#!/bin/sh
# Run from the repository root via make c [test].
testing=false
if [ "${1-}" = --test ]; then
    testing=true
    shift
fi

if [ "$#" -gt 0 ]; then
    day=$1
elif $testing; then
    day=all
else
    day=$(awk '/^export const DAY = [0-9]+;$/ { sub(/;$/, "", $5); print $5; exit }' bootstrap.js)
fi

case "$day" in
    all) set -- days/day-*/c ;;
    [1-9]|0[1-9]|1[0-9]|2[0-5])
        set -- "days/day-$(printf '%02d' "${day#0}")/c" ;;
    *) printf 'DAY muss zwischen 1 und 25 liegen (oder all).\n' >&2; exit 1 ;;
esac

build=$(mktemp -d "${TMPDIR:-/tmp}/aoc-c.XXXXXXXX") || exit 1
build=$(cd "$build" && pwd) || exit 1
trap 'rm -rf -- "$build"' EXIT
trap 'exit 1' HUP INT TERM
found=false
status=0
for folder do
    [ -d "$folder" ] || continue
    if $testing; then
        pattern='test*.c'
    elif [ -f "$folder/main.c" ]; then
        pattern=main.c
    else
        pattern='part*.c'
    fi
    for source in "$folder"/$pattern; do
        [ -f "$source" ] || continue
        found=true
        printf '%s\n' "$source"
        (
            cd "$folder" || exit 1
            # Allow the usual CC="ccache cc" form.
            ${CC:-cc} -std=c11 -Wall -Wextra "./${source##*/}" -o "$build/solution" || exit 1
            if $testing; then
                "$build/solution"
            else
                "$build/solution" ../input
            fi
        ) || status=1
    done
done

if ! $found; then
    if $testing; then
        printf 'Keine C-Tests (test*.c) gefunden.\n' >&2
    else
        printf 'Keine C-Loesung gefunden.\n' >&2
    fi
    [ "$day" = all ] || status=1
fi
exit "$status"
