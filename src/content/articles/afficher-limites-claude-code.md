---
titre: "Afficher ses limites Claude Code en permanence dans le terminal"
description: "Deux barres sous la zone de saisie : l’usage sur 5 heures et celui de la semaine, découpé en 7 paliers pour ne pas tout consommer trop tôt."
date: 2026-12-18
maj: 2026-12-19
type: tutoriel
themes: [claude-code, terminal, bash]
cle: "/statusline affiche mon usage 5 h et hebdo avec des barres"
---

Claude Code a deux limites d'usage : une sur 5 heures, une sur la semaine. La commande `/usage` les affiche, mais il faut penser à la taper. Je voulais les voir tout le temps, pour ne pas découvrir que je suis à 95 % au milieu d'une tâche.

Voici le résultat, affiché en continu sous la zone de saisie :

![Quatre états de la ligne : sous le palier du jour en vert, proche du plafond en jaune, palier dépassé en rouge, puis tirets avant la première réponse.](../../assets/articles/limites-barres.webp)
*Sortie du script avec des valeurs d'exemple. Les teintes exactes dépendent de votre terminal.*

Le `↻` indique quand chaque limite repart à zéro. La barre de 5 heures est verte, puis jaune à partir de 50 % et rouge à partir de 80 %.

## Un palier par jour pour la semaine

Dans ma première version, la barre hebdo fonctionnait comme celle de 5 heures. Mais 50 % de la semaine, c'est confortable au sixième jour et inquiétant au deuxième. Je l'ai donc découpée en sept paliers, un par jour :

| Jour | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Plafond | 14 % | 29 % | 43 % | 57 % | 71 % | 86 % | 100 % |

Le trait épais `┃` marque le plafond du jour. Les paliers se cumulent : ce que vous n'utilisez pas aujourd'hui reste disponible demain. La couleur dépend de ce plafond :

- **vert** : il reste plus de 5 points avant le plafond du jour ;
- **jaune** : il en reste 5 ou moins ;
- **rouge** : le plafond est dépassé, ou la semaine est épuisée.

Les jours partent de votre remise à zéro hebdomadaire, pas de minuit. Si elle tombe à 3 h 20, le palier suivant s'ouvre chaque jour à 3 h 20. C'est un simple repère : Claude Code ne vous bloque pas quand vous le dépassez.

## La méthode rapide : demander à Claude

Claude Code a une *status line*, une ligne que vous remplissez avec ce que vous voulez. La commande `/statusline` accepte une demande en langage naturel, écrit le script et modifie la configuration :

```text
/statusline affiche mon usage 5 h et hebdo avec des barres
```

Pour les paliers, demandez-les ensuite :

```text
Découpe la barre hebdo en 7 paliers, un plafond par jour
```

C'est en posant simplement la question à Claude Code que j'ai obtenu ma version. Si vous préférez savoir ce que vous installez, la suite explique comment le faire à la main.

## Comment ça marche

À chaque réponse, Claude Code lance votre script et lui envoie un JSON sur l'entrée standard. Tout ce que le script écrit s'affiche dans la ligne. Les limites se trouvent dans `rate_limits` :

```json
{
  "rate_limits": {
    "five_hour": { "used_percentage": 42, "resets_at": 1797626820 },
    "seven_day": { "used_percentage": 83, "resets_at": 1797819600 }
  }
}
```

Le script tourne sur votre machine et ne consomme aucun token.

## Écrire le script

Il faut `jq` pour lire le JSON (`sudo apt install jq` ou `brew install jq`). Enregistrez ceci dans `~/.claude/statusline-usage.sh` :

```bash
#!/bin/bash
# Affiche l'usage Claude Code : fenêtre de 5 h et limite hebdomadaire,
# avec un palier par jour pour la semaine.
input=$(cat)

heure() { # GNU date (Linux), sinon BSD date (macOS)
  date -d "@$1" "+$2" 2>/dev/null || date -r "$1" "+$2"
}

barre() { # nom, pourcentage, heure de remise à zéro, format de date
  local nom=$1 pct=$2 reset=$3 format=$4 largeur=15 couleur rempli sortie=
  if [ "$pct" = - ]; then
    printf '%s \033[2m--\033[0m' "$nom"
    return
  fi
  if [ "$pct" -ge 80 ]; then couleur=31    # rouge
  elif [ "$pct" -ge 50 ]; then couleur=33  # jaune
  else couleur=32; fi                      # vert
  rempli=$(( (pct * largeur + 50) / 100 ))
  for ((i = 0; i < largeur; i++)); do
    if [ "$i" -lt "$rempli" ]; then sortie+=█; else sortie+=░; fi
  done
  printf '%s \033[%sm%s %s%%\033[0m' "$nom" "$couleur" "$sortie" "$pct"
  [ "$reset" != - ] && printf ' ↻ %s' "$(heure "$reset" "$format")"
}

semaine() { # pourcentage, heure de remise à zéro
  local pct=$1 reset=$2 jour plafond reste couleur info rempli trait sortie=
  if [ "$pct" = - ] || [ "$reset" = - ]; then
    barre Hebdo "$pct" "$reset" '%a %H:%M'
    return
  fi
  # La fenêtre dure 7 jours : elle a commencé 604800 s avant la remise à zéro.
  jour=$(( ($(date +%s) - (reset - 604800)) / 86400 + 1 ))
  [ "$jour" -lt 1 ] && jour=1
  [ "$jour" -gt 7 ] && jour=7
  plafond=$(( (jour * 100 + 3) / 7 ))
  reste=$(( plafond - pct ))

  info="reste $reste%"
  if [ "$pct" -ge 100 ]; then couleur=31 info="épuisé"
  elif [ "$reste" -lt 0 ]; then couleur=31 info="+$(( -reste ))% au-dessus"
  elif [ "$reste" -le 5 ]; then couleur=33
  else couleur=32; fi

  rempli=$(( (pct * 21 + 50) / 100 ))
  for ((i = 1; i <= 21; i++)); do # 7 paliers de 3 cases
    if [ "$i" -le "$rempli" ]; then sortie+=█; else sortie+=░; fi
    if [ $((i % 3)) -eq 0 ] && [ "$i" -lt 21 ]; then
      if [ $((i / 3)) -eq "$jour" ]; then trait='1m┃'; else trait='2m│'; fi
      sortie+="\033[0;${trait}\033[0;${couleur}m"
    fi
  done
  printf 'Hebdo \033[%sm%b %s%%\033[0m J%s/7 max %s%%' "$couleur" "$sortie" "$pct" "$jour" "$plafond"
  printf ' \033[%sm(%s)\033[0m ↻ %s' "$couleur" "$info" "$(heure "$reset" '%a %H:%M')"
}

read -r p5 r5 p7 r7 < <(jq -r '
  def n: if . == null then "-" else (tonumber | round) end;
  .rate_limits as $r
  | [($r.five_hour.used_percentage | n), ($r.five_hour.resets_at | n),
     ($r.seven_day.used_percentage | n), ($r.seven_day.resets_at | n)]
  | join(" ")' <<< "$input")

barre 5h "${p5:--}" "${r5:--}" '%H:%M'
printf '  │  '
semaine "${p7:--}" "${r7:--}"
echo
```

Rendez-le exécutable :

```bash
chmod +x ~/.claude/statusline-usage.sh
```

## L'activer

Ajoutez ce bloc dans `~/.claude/settings.json`, à côté de vos réglages existants :

```json
{
  "statusLine": {
    "type": "command",
    "command": "~/.claude/statusline-usage.sh",
    "refreshInterval": 60
  }
}
```

`refreshInterval` relance le script toutes les 60 secondes. Sans lui, la ligne ne bouge pas tant que vous n'utilisez pas Claude, et le passage au palier suivant peut s'afficher en retard.

## Le tester sans attendre

Envoyez-lui un faux JSON, avec une semaine qui se termine dans quatre jours et demi :

```bash
fin=$(( $(date +%s) + 388800 ))
echo '{"rate_limits":{"five_hour":{"used_percentage":42},"seven_day":{"used_percentage":50,"resets_at":'$fin'}}}' | ~/.claude/statusline-usage.sh
```

La barre hebdo doit être rouge et indiquer `J3/7 max 43% (+7% au-dessus)`. Celle de 5 heures n'affiche pas d'heure, puisque l'exemple n'en contient pas.

## Les pièges

- **Les barres affichent `--` au démarrage.** C'est normal : les chiffres n'arrivent qu'après la première réponse de Claude. Envoyez un message.
- **Elles restent vides avec une clé API.** Ces limites ne sont transmises qu'aux abonnés Pro, Max et Ultra.
- **La status line est peut-être déjà prise.** Il n'y en a qu'une. Chez moi, un autre outil l'utilisait sans rien afficher : mon script lui retransmet le JSON pour ne pas le casser. Regardez si un bloc `statusLine` existe avant de le remplacer.
- **Rien ne s'affiche du tout ?** Vérifiez que vous avez accepté de faire confiance au dossier à l'ouverture de Claude Code. Sans cela, le script n'est pas lancé.

La [documentation de la status line](https://code.claude.com/docs/en/statusline) liste les autres données disponibles : modèle, contexte utilisé, branche Git, coût de la session.
