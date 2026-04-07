fetch('/data')
    .then(res => res.json())
    .then(data => {

        const container = d3.select("#container");

        data.forEach(d => {

            const col = container.append("div")
                .attr("class", "col-md-4 col-sm-6 mb-4");

            const card = col.append("div")
                .attr("class", "card text-center");

                //hover part 1
            card.on("mouseover", function () {
                d3.select(this).select(".hover-data").style("display", "block");
            });

            card.on("mouseout", function () {
                d3.select(this).select(".hover-data").style("display", "none");
            });


            const body = card.append("div")
                .attr("class", "card-body");

            body.append("h5")
                .attr("class", "card-title")
                .text(d.title);

                //hover part 2
            body.append("p")
                .attr("class", "hover-data small text-muted")
                .style("display", "none")
                .text(JSON.stringify(d.values));

            const chartDiv = body.append("div")
                .style("display", "flex")
                .style("justify-content", "center");

            const width = 200;
            const height = 120;


            const svg = chartDiv.append("svg")
                .attr("width", width)
                .attr("height", height);

        // Echelle
            const maxVal = d3.max(d.values);

            const y = d3.scaleLinear()
                .domain([0, maxVal])
                .range([height - 10, 10]);

            //svg d3js style
            svg.selectAll("rect")
                .data(d.values)
                .enter()
                .append("rect")
                .attr("x", (_, i) => i * 20)
                .attr("y", v => y(v))
                .attr("width", 12)
                .attr("height", v => (height - 10) - y(v))
                .attr("fill", () => `rgb(${Math.random()*255},0,255)`); //pour attribuer des couleurs inutiles

        });

    })
    .catch(err => console.error(err));