function drawRocket(svg) {
    const g = svg.append("g");

    for (let i = 0; i < 6; i++) {
        const angle = (i * 60) * Math.PI / 180;
        const r = 25;
        const tipDist = 50; 

        const leftAngle = angle - 0.5;
        const rightAngle = angle + 0.5;

        const x1 = Math.cos(leftAngle) * r;
        const y1 = Math.sin(leftAngle) * r;
        const x2 = Math.cos(rightAngle) * r;
        const y2 = Math.sin(rightAngle) * r;
        const tx = Math.cos(angle) * tipDist;
        const ty = Math.sin(angle) * tipDist;

        g.append("polygon")
            .attr("points", `${x1},${y1} ${x2},${y2} ${tx},${ty}`)
            .style("fill", "#e74c3c")
            .style("stroke", "#c0392b")
            .style("stroke-width", 1);
    }

    // круг поверх оснований треугольников
    g.append("circle")
        .attr("cx", 0).attr("cy", 0)
        .attr("r", 25)
        .style("fill", "#3498db")
        .style("stroke", "#2980b9")
        .style("stroke-width", 2);

    return g;
}
