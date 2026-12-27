#!/bin/sh
# Birlestirmeden once: soz dizimi, eksik dosya, cakisma izi, ozel bilgi ve baska dallarla ortak dosyalar.
# Kullanim: sh ortak/kontrol.sh   (hata varsa 1 doner)
cd "$(dirname "$0")/.." || exit 1
hata=0; yaz(){ echo "HATA: $1"; hata=1; }
for f in *.js; do
  case $f in three.js) continue;; esac
  s=$(node --input-type=module --check < "$f" 2>&1) || yaz "$f acilmaz: $(echo "$s" | grep -m1 Error)"
done
# cagrilan dosyalar yerinde mi
for f in $(cat index.html *.js | grep -oE "(from ?|import ?\(?|\": ?)[\"']\./[A-Za-z0-9_./-]+\.js" | sed 's/.*\.\///' | sort -u; grep -oE '"v/[A-Za-z0-9_.-]+"' index.html | tr -d '"' | sort -u); do [ -f "$f" ] || yaz "$f cagriliyor ama yok"; done
# index.html icindeki DOSYA listesi: eksik yazilan dosya yayindan sonra eski kalabilir
liste=" $(sed -n '/DOSYA=`/,/`\.split/p' index.html | sed 's/.*DOSYA=`//; s/`\.split.*//' | tr '\n' ' ') "
for f in $(cat index.html *.js | grep -oE "[\"']\./[a-z0-9-]+\.js" | sed 's/.*\.\///; s/\.js$//' | sort -u); do case "$f" in three|dosya) continue;; esac; case "$liste" in *" $f "*) ;; *) yaz "$f.js index.html icindeki DOSYA listesinde yok";; esac; done
i=$(grep -lE '^(<<<<<<<|>>>>>>>) ' index.html CLAUDE.md README.md *.js 2>/dev/null); [ -z "$i" ] || yaz "cozulmemis cakisma: $i"
git fetch -q origin 2>/dev/null || echo "not: sunucuya ulasilamadi, dallar eski olabilir"
taban=$(git merge-base HEAD origin/main) || exit 1
benim=$( (git diff --name-only "$taban"; git ls-files --others --exclude-standard) | sort -u)
# yeni eklenen satirlarda e-posta ya da gizli anahtar
o=$( (git diff "$taban"; git ls-files --others --exclude-standard | grep -E '\.(js|html|md|json|sh)$' | while read -r f; do sed 's/^/+/' "$f"; done) | grep '^+' | grep -vE 'noreply@' | grep -ciE '[a-z0-9._-]+@[a-z0-9-]+\.(com|fr|net|org|de)|BEGIN [A-Z ]*PRIVATE KEY|gh[pousr]_[A-Za-z0-9]{20}|sk-[A-Za-z0-9-]{20}')
[ "$o" = 0 ] || yaz "eklenen $o satirda e-posta ya da gizli anahtar olabilir"
n=$(git rev-list --count HEAD..origin/main); [ "$n" = 0 ] || echo "main $n adim ileride: git merge origin/main"
# baska dallarda suren isler
ben=$(git rev-parse --abbrev-ref HEAD)
for d in $(git for-each-ref --format='%(refname:short)' refs/remotes/origin | grep -vE '^origin(/HEAD|/main)?$'); do
  [ "$d" = "origin/$ben" ] && continue
  [ "$(git rev-list --count origin/main.."$d")" = 0 ] && continue
  onun=$(git diff --name-only "origin/main...$d"); echo "suren is: ${d#origin/} ($(git log -1 --format=%cr "$d")): $(echo $onun | cut -c1-200)"
  for f in $onun; do echo "$benim" | grep -qxF "$f" && echo "  DIKKAT, ikiniz de dokunuyorsunuz: $f"; done
done
[ $hata = 0 ] && echo "TEMIZ"; exit $hata
