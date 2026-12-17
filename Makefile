.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1241 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1241 demo
grafico:
	./bin/ara1241 grafico assets/grafico.svg
serve:
	./bin/ara1241 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1241 grafico /tmp/ara1241-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1241-grafico-check.svg
	./bin/ara1241 demo > /dev/null
	./bin/ara1241 diagnose exemplo/pedidos.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
