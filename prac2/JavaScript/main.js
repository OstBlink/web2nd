document.addEventListener("DOMContentLoaded", function () {
    const svg = d3.select("svg").attr("width", 600).attr("height", 600);

    drawPath(svg);
    let pict = drawRocket(svg);
    pict.attr("transform", "translate(400,400)");

    document.getElementById("btn-animate").addEventListener("click", function () {
        runAnimation(document.getElementById("setting"));
    });

    document.getElementById("btn-clr").addEventListener("click", function () {
        d3.select("svg").selectAll("*").remove();
        drawPath(svg);
        let p = drawRocket(svg);
        p.attr("transform", "translate(400,400)");
    });
});

const runAnimation = (dataForm) => {
    const svg = d3.select("svg");
    const duration = Number(dataForm.duration.value) || 4000;
    const startScale = Number(dataForm.sx.value) || 1;
    const endScale = Number(dataForm.sx2.value) || 1;
    const startRot = Number(dataForm.rot.value) || 0;
    const endRot = Number(dataForm.rot2.value) || 0;

    let easeFn;
    switch (dataForm.easing.value) {
        case "linear":  easeFn = d3.easeLinear;  break;
        case "elastic": easeFn = d3.easeElastic; break;
        case "bounce":  easeFn = d3.easeBounce;  break;
        default:        easeFn = d3.easeLinear;
    }

    svg.selectAll("*").remove();
    const pathEl = drawPath(svg);
    const pict = drawRocket(svg);

    pict.attr("transform", "translate(400,400)")
        .transition()
        .duration(duration)
        .ease(easeFn)
        .attrTween("transform", translateAlong(pathEl.node(), startScale, endScale, startRot, endRot));
};
