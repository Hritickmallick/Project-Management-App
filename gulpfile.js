const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const autoprefixer = require('gulp-autoprefixer').default;
const cleanCSS = require('gulp-clean-css');

const paths = {
    scss: './src/scss/**/*.scss',
    mainScss: './src/scss/style.scss',
    cssDest: './src/css'
};

// Compile SCSS
function styles() {
    return gulp
        .src(paths.mainScss)

        // Start sourcemaps
        .pipe(sourcemaps.init())

        // Compile SCSS
        .pipe(
            sass({
                style: 'expanded'
            }).on('error', sass.logError)
        )

        // Add vendor prefixes
        .pipe(
            autoprefixer({
                cascade: false
            })
        )

        // Minify CSS
        .pipe(cleanCSS())

        // Write sourcemaps
        .pipe(sourcemaps.write('.'))

        // Output CSS
        .pipe(gulp.dest(paths.cssDest));
}

// Watch files
function watchFiles() {
    gulp.watch(paths.scss, styles);
}

// Export tasks
exports.styles = styles;
exports.watch = gulp.series(styles, watchFiles);
exports.default = gulp.series(styles);
