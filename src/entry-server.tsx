// Build-time only: renders a page to HTML for pre-rendering (see scripts/prerender.mjs).
import {StrictMode} from 'react';
import {prerenderToNodeStream} from 'react-dom/static';
import {StaticRouter} from 'react-router-dom';
import App from './App.tsx';

export {ROUTE_META, getRouteMeta} from './seo/routeMeta';

export async function render(url: string): Promise<string> {
  const {prelude} = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
  return await new Promise<string>((resolve, reject) => {
    let html = '';
    prelude.setEncoding('utf8');
    prelude.on('data', (chunk: string) => (html += chunk));
    prelude.on('end', () => resolve(html));
    prelude.on('error', reject);
  });
}
