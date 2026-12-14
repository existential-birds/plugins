.PHONY: verify hooks

verify:
	node scripts/verify.mjs

hooks:
	git config core.hooksPath .githooks
