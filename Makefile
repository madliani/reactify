# Reactify commands

## pnpm commands

install:
	pnpm install

update:
	pnpm up -i --latest


## Linting commands

check:
	pnpm check
	pnpm check:styles
	pnpm check:spell


## Testing commands

test:
	pnpm test

test-ui:
	pnpm test:ui


## Server commands

serve:
	pnpm serve

serve-preview:
	pnpm build
	pnpm serve:preview
