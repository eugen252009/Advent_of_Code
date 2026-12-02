.DEFAULT_GOAL := help
LANG_GOALS := $(filter js c,$(MAKECMDGOALS))
.PHONY: js c test
ifneq ($(filter test,$(MAKECMDGOALS)),)
ifneq ($(words $(LANG_GOALS)),1)
$(error Usage: make js test or make c test [DAY=03])
endif
ifneq ($(words $(MAKECMDGOALS)),2)
$(error Usage: make js test or make c test [DAY=03])
endif
TEST_FLAG := --test
endif

test:
	@:

js:
	node --test

c: export CC := $(CC)
c:
	@sh scripts/run-c.sh $(TEST_FLAG) $(if $(DAY),'$(DAY)')

.PHONY: build help next_year fetch doctor

doctor:
	@sh scripts/doctor.sh

# Positional day: make fetch 03. Reject other additional targets.
ifneq ($(filter fetch,$(MAKECMDGOALS)),)
FETCH_ARGS := $(filter-out fetch,$(MAKECMDGOALS))
ifneq ($(words $(FETCH_ARGS)),0)
ifneq ($(words $(FETCH_ARGS)),1)
$(error Usage: make fetch DAY [YEAR=YYYY])
endif
ifneq ($(shell printf '%s' '$(FETCH_ARGS)' | grep -E '^([0-9]{1,2}|all)$$'),$(FETCH_ARGS))
$(error Usage: make fetch DAY [YEAR=YYYY])
endif
.PHONY: $(FETCH_ARGS)
$(FETCH_ARGS):
	@:
endif
endif

build:
	cd fetchPuzzles && go build -o ../getPuzzle .

next_year:
	@node scripts/next-year.mjs $(if $(YEAR),'$(YEAR)')

fetch:
	cd fetchPuzzles && go run . -output ../days -cookie ../cookie $(if $(YEAR),-year '$(YEAR)') $(if $(filter all,$(FETCH_ARGS)),-all,$(if $(FETCH_ARGS),-day '$(patsubst 0%,%,$(FETCH_ARGS))',-today))

help:
	@echo 'make next_year [YEAR=2027]  Neuen Jahres-Worktree vorbereiten'
	@echo 'make fetch                 Heutige AoC-Aufgabe und Input laden (1.–25. Dez.)'
	@echo 'make fetch 03 [YEAR=2027]   Aufgabe und Input für Tag 03 laden'
	@echo 'make fetch all [YEAR=2024] Alle Tage eines abgeschlossenen Jahres laden'
	@echo 'make js [test]             JS-/TS-Tests mit Node ausführen'
	@echo 'make c [DAY=03]            C-Lösung starten (Standardtag: bootstrap.js)'
	@echo 'make c test [DAY=03]       C-Tests ausführen (Standard: alle Tage)'
	@echo 'make build                 Downloader bauen'
	@echo 'make doctor                Node.js, Go und Cookie prüfen'
