import type { APIRoute } from 'astro';
import { site } from '../data/site';

export const GET: APIRoute = () =>
  Response.json({
    name: site.name,
    launchDate: site.launchDate,
    launchDisplay: site.launchDisplay,
    timezone: site.timezoneLabel,
    loopParam: site.loopParam,
    status: 'scheduled',
    description: site.description
  });
