import { serveForm, type PagesContext } from '../../../src/lib/pages';

export const onRequestGet = (context: PagesContext) => serveForm(context, 'en');
