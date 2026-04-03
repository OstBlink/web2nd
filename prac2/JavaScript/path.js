function createPathData() {
    return [
        {x: 400, y: 400},
        {x: 400, y: 200},
        {x: 200, y: 400},
        {x: 200, y: 200}
    ];
}

const drawPath = (svg) => {
    const dataPoints = createPathData();
    const line = d3.line()
        .x((d) => d.x)
        .y((d) => d.y);

    const path = svg.append('path')
        .attr('d', line(dataPoints))
        .attr('stroke', '#aaa')
        .attr('fill', 'none')
        .attr('stroke-width', 2)
        .attr('stroke-dasharray', '6,4');

    return path;
}

function translateAlong(path, startScale, endScale, startRot, endRot) {
    const length = path.getTotalLength();
    return function() {
        return function(t) {
            const {x, y} = path.getPointAtLength(t * length);
            const scale = startScale + (endScale - startScale) * t;
            const rot = startRot + (endRot - startRot) * t;
            return `translate(${x},${y}) scale(${scale}) rotate(${rot})`;
        };
    };
}
