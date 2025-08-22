class RainDrop {
    constructor(canvasWidth, canvasHeight, ctx) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * -canvasHeight;
        this.speed = Math.random() * 3 + 5;
        this.length = Math.random() * 15 + 5;
        this.opacity = Math.random() * 0.5 + 0.2;

        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.ctx = ctx;
    }

    update() {
        this.y += this.speed;

        if (this.y > this.canvasHeight) {
            this.y = -this.length;
            this.x = Math.random() * this.canvasWidth;
        }
    }

    draw() {
        this.ctx.beginPath();
        this.ctx.moveTo(this.x, this.y);
        this.ctx.lineTo(this.x, this.y + this.length);
        this.ctx.strokeStyle = `rgba(174, 194, 224, ${this.opacity})`;
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }
}

/** CLOUDS FUNC's BLOCK */

/**
 *
 * @param {'thunder-cloud' | 'cloudy-cloud'} mode
 * @param {number} index
 * @returns
 */
function cloudSprite(mode, index) {
    return `<svg class="icon__cloud cloud${index}">
                    <use xlink:href="#${mode}"></use>
                </svg>`;
}
/**
 * Функция по добавлению облаков в элемент
 * @param {Element} node
 * @param {boolean} [clear=false]
 * @param {'thunder-cloud' | 'cloudy-cloud' | undefined} mode
 */
function addClouds(node, clear = false, mode = 'cloudy-cloud') {
    node.innerHTML = '';
    if (!clear) {
        for (let i = 0; i < 8; i++) {
            node.insertAdjacentHTML('beforeend', cloudSprite(mode, i));
        }
    }
}

/** CLOUDS FUNC's BLOCK END */

/** FLASH FUNC */
/**
 *
 * @param {'add' | 'remove'} mode
 */
function toggleFlashlight(mode = 'remove') {
    const container = document.querySelector('.container');
    if (mode === 'add') {
        const flashDiv = document.createElement('div');
        flashDiv.className = 'flash';
        container.appendChild(flashDiv);
    } else {
        const flash = container.querySelector('.flash');
        if (flash) {
            flash.remove();
        }
    }
}

/** CONTENT TEXT SWAP */
/**
 *
 * @param {Element} titleNode
 * @param {Element} contentNode
 * @param {'cloudy' | 'rain' | 'main' | 'thunder'} mode
 */
function contentTextSwap(titleNode, contentNode, mode) {
    const MODES = {
        main: {
            title: 'Weather Effects',
            content: 'Select one of the effects you want to look at.',
        },
        cloudy: {
            title: 'Simple Clouds Fly background effect, made using css.',
            content: 'This is like the content on the background of clouds.',
        },
        rain: {
            title: 'The Rain background effect, made using canvas.',
            content: 'This is like the content on the background of rain.',
        },
        thunder: {
            title: 'Simple Thunderstorm background effect, made using css, canvas.',
            content: 'This is like the content on the background of thunderstorm',
        },
    };
    titleNode.innerText = MODES[mode].title;
    contentNode.innerText = MODES[mode].content;
}

document.addEventListener('DOMContentLoaded', function () {
    // Links
    const mainButton = document.querySelector('#mainButton');
    const cloudButton = document.querySelector('#cloudButton');
    const rainButton = document.querySelector('#rainButton');
    const thunderButton = document.querySelector('#thunderButton');
    // Content vars
    const contentTitle = document.querySelector('#content__title');
    const contentText = document.querySelector('#content__text');
    // Control & btns
    const controls = document.querySelector('.controls');
    const pauseBtn = document.querySelector('#pauseBtn');
    const playBtn = document.querySelector('#playBtn');
    // Clouds var
    const cloudsContainer = document.querySelector('.flyingCloudsContainer');
    // Rain var
    const canvas = document.getElementById('rain-canvas');
    const ctx = canvas.getContext('2d');
    let canvasWidth, canvasHeight;
    let rainDrops = [];
    let animationId;
    let isRaining = true;

    /**
     *
     * @param {'cloudy' | 'rain' | 'thunder' | 'main'} btn
     */
    function linksClassesManager(btn) {
        switch (btn) {
            case 'cloudy':
                cloudButton.classList.add('none');
                rainButton.classList.remove('none');
                thunderButton.classList.remove('none');
                mainButton.classList.remove('none');
                controls.classList.remove('none');
                break;
            case 'rain':
                cloudButton.classList.remove('none');
                rainButton.classList.add('none');
                thunderButton.classList.remove('none');
                mainButton.classList.remove('none');
                controls.classList.remove('none');
                break;
            case 'thunder':
                cloudButton.classList.remove('none');
                rainButton.classList.remove('none');
                thunderButton.classList.add('none');
                mainButton.classList.remove('none');
                controls.classList.remove('none');
                break;
            default:
                cloudButton.classList.remove('none');
                rainButton.classList.remove('none');
                thunderButton.classList.remove('none');
                mainButton.classList.add('none');
                controls.classList.add('none');
                break;
        }
    }

    /* RAIN BLOCK */
    function setCanvasSize() {
        canvasWidth = canvas.width = window.innerWidth;
        canvasHeight = canvas.height = window.innerHeight;
    }

    // Функция создания капель дождя
    function createRainDrops(clearDrops = false) {
        rainDrops.length = 0;
        if (!clearDrops) {
            for (let i = 0; i < 200; i++) {
                rainDrops.push(new RainDrop(canvasWidth, canvasHeight, ctx));
            }
        }
    }
    // Анимация дождя
    function animateRain() {
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        rainDrops.forEach((drop) => {
            drop.draw();
            if (isRaining) {
                drop.update();
            }
        });

        animationId = requestAnimationFrame(animateRain);
    }

    function stopAnimation() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    }

    function initRain() {
        stopAnimation();
        isRaining = true;
        setCanvasSize();
        createRainDrops();
        animateRain();
    }

    function stopRain() {
        stopAnimation();
        createRainDrops(true);
        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    }

    /* END RAIN BLOCK */

    /* Button handlers */
    function pauseHandler() {
        const clouds = document.querySelectorAll('.icon__cloud');
        const flash = document.querySelector('.flash');
        isRaining = false;
        if (clouds) {
            clouds.forEach(
                (cloud) => (cloud.style.animationPlayState = 'paused')
            );
        }
        if (flash) flash.style.animationPlayState = 'paused';
    }

    function playHandler() {
        const clouds = document.querySelectorAll('.icon__cloud');
        const flash = document.querySelector('.flash');
        isRaining = true;
        if (clouds)
            clouds.forEach(
                (cloud) => (cloud.style.animationPlayState = 'running')
            );
        if (flash) flash.style.animationPlayState = 'running';
    }

    function cloudButtonHandler() {
        linksClassesManager('cloudy');
        document.body.className = 'cloudy';
        stopRain();
        toggleFlashlight();
        addClouds(cloudsContainer, false, 'cloudy-cloud');
        contentTextSwap(contentTitle, contentText, 'cloudy');
    }

    function rainButtonHandler() {
        linksClassesManager('rain');
        document.body.className = 'rain';
        toggleFlashlight();
        addClouds(cloudsContainer, true);
        initRain();
        contentTextSwap(contentTitle, contentText, 'rain');
    }

    function thunderButtonHandler() {
        linksClassesManager('thunder');
        document.body.className = 'thunder';
        toggleFlashlight('add');
        addClouds(cloudsContainer, false, 'thunder-cloud');
        initRain();
        contentTextSwap(contentTitle, contentText, 'thunder');
    }

    function mainButtonHandler() {
        linksClassesManager('main');
        document.body.className = '';
        toggleFlashlight();
        addClouds(cloudsContainer, true);
        stopRain();
        contentTextSwap(contentTitle, contentText, 'main');
    }

    // Обработчики событий
    cloudButton.addEventListener('click', cloudButtonHandler);
    rainButton.addEventListener('click', rainButtonHandler);
    thunderButton.addEventListener('click', thunderButtonHandler);
    mainButton.addEventListener('click', mainButtonHandler);
    pauseBtn.addEventListener('click', pauseHandler);
    playBtn.addEventListener('click', playHandler);

    window.addEventListener('resize', function () {
        setCanvasSize();
        createRainDrops();
        if (animationId) {
            stopAnimation()
            animateRain();
        }
    });
});
