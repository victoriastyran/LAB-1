// 1. Імпорт Gulp та плагінів
const { src, dest, watch, series, parallel } = require('gulp');
const fileInclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const cssnano = require('gulp-cssnano');
const uglify = require('gulp-uglify');
const rename = require('gulp-rename');
const browserSync = require('browser-sync').create();

// --- ТАСКИ BOOTSTRAP ---

const bootstrap_css_task = () => {
    return src('node_modules/bootstrap/dist/css/bootstrap.min.css')
        .pipe(dest('dist/css'))
        .pipe(browserSync.stream());
};

const bootstrap_js_task = () => {
    return src('node_modules/bootstrap/dist/js/bootstrap.min.js')
        .pipe(dest('dist/js'));
};

// --- ТАСКИ ОБРОБКИ (ЛР 4, 5) ---

const scss_task = () => {
    return src('app/scss/main.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(cssnano())
        .pipe(rename('index.min.css'))
        .pipe(dest('dist/css'))
        .pipe(browserSync.stream());
};

const html_task = () => {
    return src('app/*.html')
        .pipe(fileInclude({ prefix: '@@', basepath: '@file' }))
        .pipe(dest('dist'))
        .pipe(browserSync.stream());
};

const js_task = () => {
    return src('app/js/script.js')
        .pipe(uglify())
        .pipe(rename({ suffix: '.min' }))
        .pipe(dest('dist/js'));
};

const img_task = () => {
    return src('app/imgs/**/*', {encoding: false}).pipe(dest('dist/imgs'));
};

// Копіювання JSON-даних (ЛР №5)
const data_task = () => {
    return src('app/data/data.json')
        .pipe(dest('dist/data'));
};

// --- АВТОМАТИЗАЦІЯ ТА ЗАПУСК ---

const server = (done) => {
    browserSync.init({ server: { baseDir: 'dist' }, notify: false });
    done();
};

const reload = (done) => { browserSync.reload(); done(); };

const watcher = () => {
    watch('app/scss/**/*.scss', scss_task);
    watch(['app/*.html', 'app/components/*.html'], series(html_task, reload));
    watch('app/js/*.js', series(js_task, reload));
    watch('app/imgs/**/*', series(img_task, reload));
    watch('app/data/*.json', series(data_task, reload)); 
};

const build = parallel(html_task, scss_task, js_task, img_task, data_task, bootstrap_css_task, bootstrap_js_task); 
exports.default = series(build, server, watcher);