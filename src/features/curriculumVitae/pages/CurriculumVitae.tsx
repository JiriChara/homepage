import { Helmet } from 'react-helmet-async';

import CvSection from '../components/CvSection';
import CvIntro from '../components/CvIntro';
import CvEmploymentHistory from '../components/CvEmploymentHistory';
import CvEducation from '../components/CvEducation';
import CvSkills from '../components/CvSkills';
import CvLanguages from '../components/CvLanguages';

const openSource = [
  {
    name: 'vue-kindergarten',
    href: 'https://github.com/JiriChara/vue-kindergarten',
    description: '309 GitHub stars — authorisation library for Vue.js applications.',
  },
  {
    name: 'vuex-crud',
    href: 'https://github.com/JiriChara/vuex-crud',
    description: '228 GitHub stars — CRUD helpers for Vuex stores.',
  },
  {
    name: 'kindergarten',
    href: 'https://github.com/JiriChara/kindergarten',
    description: '186 GitHub stars — JavaScript authorisation library.',
  },
  {
    name: 'vue-gravatar',
    href: 'https://github.com/JiriChara/vue-gravatar',
    description: '112 GitHub stars — Gravatar component for Vue.js.',
  },
];

export default function CurriculumVitae() {
  return (
    <article className="py-6 px-4 space-y-6">
      <Helmet>
        <title>
          Curriculum Vitae - Jiří Chára
        </title>
      </Helmet>

      <CvIntro />

      <CvEmploymentHistory />

      <CvSection title="Open Source & Projects">
        <ul className="list-disc ml-5 space-y-1">
          {openSource.map(({ name, href, description }) => (
            <li key={name}>
              <a
                className="underline hover:brightness-125 hover:decoration-sky-400"
                href={href}
              >
                <strong>{name}</strong>
              </a>
              {': '}
              {description}
            </li>
          ))}

          <li>
            <strong>Garmin Connect IQ app (2026)</strong>
            {': '}
            watch app in Monkey C with strict typing, automated tests, and
            support for 32 device profiles, developed with agentic AI
            workflows.
          </li>
        </ul>

        <p>
          More code on
          {' '}
          <a
            className="underline hover:brightness-125 hover:decoration-sky-400"
            href="https://github.com/JiriChara"
          >
            github.com/JiriChara
          </a>
          .
        </p>
      </CvSection>

      <CvEducation />

      <CvSkills />

      <CvLanguages />

      <CvSection title="Driving">
        <p>
          Holder of European driving license, Category B
        </p>
      </CvSection>

      <CvSection title="Hobbies & Interests">
        <p>
          Hiking, traveling, running, drones, spicy food, music, cooking,
          technology, reading, gym and more.
        </p>
      </CvSection>

      <CvSection title="Professional Interests">
        <p>
          Frontend Architecture, Design Systems, Micro Frontends, TypeScript,
          React, Vue.js, AI-Assisted Development, Progressive Web
          Applications, Front-End Performance, Test-Driven Development,
          Mentoring, Agile Ways of Working.
        </p>
      </CvSection>
    </article>
  );
}
