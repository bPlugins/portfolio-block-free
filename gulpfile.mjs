import gulp from 'gulp';
import zip from 'gulp-zip';
import { deleteAsync } from 'del';

gulp.task('clean', async () => await deleteAsync(['languages/*', 'bundled']));

export const bundle = () => gulp.src([
	'**/*',
	// '**/*' skips dotfiles, so none ship (Plugin Check: hidden_files). The ESLint
	// config the build needs lives in package.json under "eslintConfig".
	'!bundled/**',
	'!.wp-all-test/**',
	'!node_modules/**',
	// src/ and the build configuration ship with the plugin (WordPress.org
	// guideline 4): the human-readable source of everything in build/, and
	// what is needed to build it again (see "Source Code" in readme.txt).
	// package-lock.json ships too, so a rebuild gets the same library versions.
	// Local working folders (video renders, docs, marketing): never part of the plugin.
	'!video-p/**',
	'!docs-p/**',
	'!marketing/**',
	'!.bpl-tools-ref',
	'!languages/portfolio-block-js.pot',
	'!.gitignore',
	'!readme.md',
	'!todo.txt',
	// Read files as binary: gulp 5 reads them as UTF-8 text by default, which
	// damages every image and .mo file in the zip.
], { encoding: false }).pipe(
	zip('portfolio-block.zip')
).pipe(
	gulp.dest('bundled')
);