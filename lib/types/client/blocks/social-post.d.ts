/**
 * Social post previews: an X post/thread and a LinkedIn feed post, drawn
 * close to the real platforms so a draft can be reviewed before publishing.
 * Post text is shown exactly as typed (line breaks and blank lines kept, no
 * Markdown); links, mentions and hashtags are coloured the way the platforms
 * colour them. Nothing is fetched except the image URLs the spec provides.
 * @module @forever-lwy/dsh-genui/client/blocks/social-post
 */
import { type ReactElement } from 'react';
import type { GenuiLinkedInPost, GenuiXPost } from '../spec.ts';
import type { AnswersState } from './state.ts';
/** One card per post, joined by X's thread line, each with its own counter. */
export declare function XPostNode({ node, answers }: {
    node: GenuiXPost;
    answers?: AnswersState | undefined;
}): ReactElement;
/** LinkedIn feed card with the "…see more" fold, expandable locally, and a device switch. */
export declare function LinkedInPostNode({ node, answers }: {
    node: GenuiLinkedInPost;
    answers?: AnswersState | undefined;
}): ReactElement;
