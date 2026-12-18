---
titre: "Afficher ses limites Claude Code en permanence dans le terminal"
description: "Deux barres de progression sous la zone de saisie : l’usage de la fenêtre de 5 heures, celui de la semaine, et l’heure de remise à zéro."
date: 2026-12-18
type: tutoriel
themes: [claude-code, terminal, bash]
cle: "/statusline affiche mon usage 5 h et hebdo avec des barres"
---

Claude Code a deux limites d'usage : une sur 5 heures, une sur la semaine. La commande `/usage` les affiche, mais il faut penser à la taper. Je voulais les voir tout le temps, pour ne pas découvrir que je suis à 95 % au milieu d'une tâche.

Voici le résultat, affiché en continu sous la zone de saisie :

![Quatre états de la ligne : barres vertes, jaunes, rouges, puis tirets avant la première réponse.](../../assets/articles/limites-barres.webp)
*Sortie du script avec des valeurs d'exemple. Les teintes exactes dépendent de votre terminal.*

Le `↻` indique quand chaque limite repart à zéro. La barre est verte, puis jaune à partir de 50 % et rouge à partir de 80 %.

## La méthode rapide : demander à Claude

Claude Code a une *status line*, une ligne que vous remplissez avec ce que vous voulez. La commande `/statusline` accepte une demande en langage naturel, écrit le script et modifie la configuration :

```text
/statusline affiche mon usage 5 h et hebdo avec des barres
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
# Affiche l'usage Claude Code : fenêtre de 5 h et limite hebdomadaire.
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

read -r p5 r5 p7 r7 < <(jq -r '
  def n: if . == null then "-" else (tonumber | round) end;
  .rate_limits as $r
  | [($r.five_hour.used_percentage | n), ($r.five_hour.resets_at | n),
     ($r.seven_day.used_percentage | n), ($r.seven_day.resets_at | n)]
  | join(" ")' <<< "$input")

barre 5h "${p5:--}" "${r5:--}" '%H:%M'
printf '  │  '
barre Hebdo "${p7:--}" "${r7:--}" '%a %H:%M'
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
    "command": "~/.claude/statusline-usage.sh"
  }
}
```

## Le tester sans attendre

Envoyez-lui un faux JSON :

```bash
echo '{"rate_limits":{"five_hour":{"used_percentage":42},"seven_day":{"used_percentage":83}}}' | ~/.claude/statusline-usage.sh
```

Les deux barres doivent apparaître, sans l'heure puisque l'exemple n'en contient pas.

## Les pièges

- **Les barres affichent `--` au démarrage.** C'est normal : les chiffres n'arrivent qu'après la première réponse de Claude. Envoyez un message.
- **Elles restent vides avec une clé API.** Ces limites ne sont transmises qu'aux abonnés Pro, Max et Ultra.
- **La status line est peut-être déjà prise.** Il n'y en a qu'une. Chez moi, un autre outil l'utilisait sans rien afficher : mon script lui retransmet le JSON pour ne pas le casser. Regardez si un bloc `statusLine` existe avant de le remplacer.
- **Rien ne s'affiche du tout ?** Vérifiez que vous avez accepté de faire confiance au dossier à l'ouverture de Claude Code. Sans cela, le script n'est pas lancé.

La [documentation de la status line](https://code.claude.com/docs/en/statusline) liste les autres données disponibles : modèle, contexte utilisé, branche Git, coût de la session.
