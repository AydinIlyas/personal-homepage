/**
 * All site content in one object. Used only to find out which languages are
 * complete; components import the single data files directly.
 */
import { availableLocales } from '../lib/i18n';
import { PRESENT_LABEL } from '../lib/format';
import { certificates } from './certificates';
import { contacts } from './contacts';
import { education } from './education';
import { jobs } from './jobs';
import { spokenLanguages } from './languages';
import { profile } from './profile';
import { projects } from './projects';
import { skillGroups } from './skills';
import { sections, ui } from './ui';

export const content = {
	profile, contacts, jobs, projects, skillGroups, education, certificates, spokenLanguages, sections, ui, PRESENT_LABEL,
};

/** Languages the site is built in and the switch offers. */
export const siteLocales = availableLocales(content);
