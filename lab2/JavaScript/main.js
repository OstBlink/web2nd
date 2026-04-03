document.addEventListener("DOMContentLoaded", function() {
    const width = 600;
    const height = 600;
    d3.select("svg")
    .attr("width", width)
    .attr("height", height);

    document.getElementById('btn-draw').addEventListener("click", function(){
        draw(document.getElementById('setting'));
    })

    document.getElementById('btn-animate').addEventListener("click", function() {
        runAnimation(document.getElementById('setting'));
    })

    document.getElementById('btn-clr').addEventListener("click", function(){
        drawClear();
    })

    document.getElementById('enableAnim').addEventListener("change", function(){
        const animOnly = document.querySelectorAll('.anim-only');
        const btnDraw = document.getElementById('btn-draw');
        if (this.checked) {
            animOnly.forEach(el => el.style.display = 'inline');
            btnDraw.style.display = 'none';
        } else {
            animOnly.forEach(el => el.style.display = 'none');
            btnDraw.style.display = '';
        }
    })

    document.getElementById('trailMovement').addEventListener("change", function(){
        const trailCtrl = document.querySelectorAll('.trail-ctrl');
        if (!this.checked) {
            trailCtrl.forEach(el => el.style.display = 'inline');
        } else {
            trailCtrl.forEach(el => el.style.display = 'none');
        }
    })
})

const draw = (dataForm) => {
    const svg = d3.select("svg")
    let pict = drawSmile(svg)
    pict.attr("transform", `translate(${dataForm.cx.value}, ${dataForm.cy.value})
        scale(${dataForm.sx.value},${dataForm.sy.value})
        rotate(${dataForm.rot.value})`)
}

const drawClear = () => {
    d3.select("svg").selectAll('*').remove()
}

const runAnimation = (dataForm) => {
    const svg = d3.select("svg")
    let pict = drawSmile(svg);
    let easeAn;

    switch(dataForm.easing.value) {
        case 'linear': easeAn = d3.easeLinear; break;
        case 'elastic': easeAn = d3.easeElastic; break;
        case 'bounce': easeAn = d3.easeBounce; break;
        default: consoleLog("what the fuck did you do?"); break;
    }

    if(!dataForm.trailMovement.checked) {
        pict.attr("transform",
                `translate(${dataForm.cx.value}, ${dataForm.cy.value}), 
                scale(${dataForm.sx.value},${dataForm.sy.value})
                rotate(${dataForm.rot.value})`)
            .transition(svg)
            .duration(6000)
            .ease(easeAn)
            .attr("transform",
                `translate(${dataForm.cx2.value}, ${dataForm.cy2.value})
                scale(${dataForm.sx2.value},${dataForm.sy2.value})
                rotate(${dataForm.rot2.value})`);
    } else {
        let path = drawPath(Number(dataForm.trail.value));
        pict.transition()
        .ease(d3.easeLinear) // установить в зависимости от настроек
        .duration(6000)
        .attrTween('transform', translateAlong(path.node()));
    }
}

