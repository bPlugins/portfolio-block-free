import gulp from 'gulp';
import zip from 'gulp-zip';
import { deleteAsync } from 'del';

gulp.task('clean', async () => await deleteAsync(['languages/*', 'bundled']));

export const bundle = () => gulp.src([
	'**/*',
	// '**/*' skips dotfiles; the build's ESLint step needs this one.
	'.eslintrc.js',
	'!bundled/**',
	'!node_modules/**',
	// src/ and the build configuration ship with the plugin (WordPress.org
	// guideline 4): the human-readable source of everything in build/, and
	// what is needed to build it again (see "Source Code" in readme.txt).
	// Local working folders (video renders, docs, marketing): never part of the plugin.
	'!video-p/**',
	'!docs-p/**',
	'!marketing/**',
	'!.bpl-tools-ref',
	'!languages/portfolio-block-js.pot',
	'!.gitignore',
	'!package-lock.json',
	'!readme.md',
	'!todo.txt',
]).pipe(
	zip('portfolio-block.zip')
).pipe(
	gulp.dest('bundled')
);