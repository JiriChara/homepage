all: cv-en.pdf lebenslauf-de.pdf

%.pdf: %.tex
	xelatex -interaction=nonstopmode $<

clean:
	rm -f *.aux *.log *.out
