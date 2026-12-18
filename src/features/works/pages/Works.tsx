import { Helmet } from 'react-helmet-async';

import HpeLink from '../../../components/HpeLink';

import installer from '../../../assets/installer.png';
import xbav from '../../../assets/xbav.png';
import appdirect from '../../../assets/appdirect.png';
import mvs from '../../../assets/mvs.jpg';
import organisedminds from '../../../assets/organisedminds.png';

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

export default function Works() {
  return (
    <article className="py-6 px-4 space-y-6 divide-y divide-sky-400 divide-y-2">
      <Helmet>
        <title>Projects - Jiří Chára</title>
      </Helmet>

      <section className="container mx-auto">
        <h2 className="text-2xl mb-4 font-bold">Projects & Experience</h2>

        <p>
          Over 15 years of building web applications in TypeScript, React, and
          Vue — from a real-time startup product to enterprise platforms,
          design systems, and micro-frontends. Below is where I did it, plus
          the open-source libraries I authored along the way.
        </p>
      </section>

      <section className="container mx-auto">
        <h2 className="text-2xl mb-1 mt-4 font-bold" id="hpe">
          <a className="hover:brightness-125" href="#hpe">
            Hewlett Packard Enterprise (2021–2025)
          </a>
        </h2>

        <p className="mb-4 text-gray-500">
          <small>
            Senior Cloud Engineer (Front-End) · Munich · TypeScript, React,
            Redux, Grommet design system
          </small>
        </p>

        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-x-6">
          <div className="md:w-1/3">
            <img
              className="h-auto rounded shadow"
              alt="HPE Ezmeral Data Fabric Installer"
              src={installer}
            />
          </div>

          <div className="md:w-2/3 space-y-4">
            <p>
              At
              {' '}
              <HpeLink />
              {' '}
              I developed the next-generation UI for
              {' '}
              <a
                className="underline hover:brightness-125 hover:decoration-sky-400"
                href="https://www.hpe.com/us/en/software/ezmeral-data-fabric.html"
              >
                HPE Ezmeral Data Fabric
              </a>
              , HPE&apos;s edge-to-cloud data platform — including a wizard
              that lets users install the software on existing clusters.
            </p>

            <p>
              I designed and delivered enterprise-scale features with a focus
              on usability, performance, maintainability, and frontend
              architecture, collaborating across engineering teams. I also
              contributed to code quality and development practices and
              supported full-stack work around backend APIs, build pipelines,
              and deployment tooling.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto">
        <h2 className="text-2xl mb-1 mt-4 font-bold" id="xempus">
          <a className="hover:brightness-125" href="#xempus">
            Xempus AG (2018–2021)
          </a>
        </h2>

        <p className="mb-4 text-gray-500">
          <small>
            Senior Front-End Engineer · Munich · Vue.js, TypeScript, Vuetify,
            micro-frontends, Docker, Kubernetes
          </small>
        </p>

        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-x-6">
          <div className="md:w-1/3">
            <img
              className="h-auto rounded shadow"
              alt="Xempus Employer Manager"
              src={xbav}
            />
          </div>

          <div className="md:w-2/3 space-y-4">
            <p>
              The
              {' '}
              <a
                className="underline hover:brightness-125 hover:decoration-sky-400"
                href="https://www.xempus.com"
              >
                Xempus
              </a>
              {' '}
              platform digitalises occupational retirement pensions in
              Germany, serving regular users, agents, employers, and insurance
              companies.
            </p>

            <p>
              As a Senior Front-End Engineer, I developed and maintained
              platform features and contributed to the frontend architecture —
              including the adoption and evolution of a micro-frontend
              architecture and a reusable design system, so features could be
              built once and shared across the platform. Services ran
              containerised with Docker and Kubernetes.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto">
        <h2 className="text-2xl mb-1 mt-4 font-bold" id="appdirect">
          <a className="hover:brightness-125" href="#appdirect">
            AppDirect, Inc. (2015–2018)
          </a>
        </h2>

        <p className="mb-4 text-gray-500">
          <small>
            Senior Front-End Engineer · Munich · React, Redux
          </small>
        </p>

        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-x-6">
          <div className="md:w-1/3">
            <img
              className="h-auto rounded shadow"
              alt="AppDirect Marketplace"
              src={appdirect}
            />
          </div>

          <div className="md:w-2/3 space-y-4">
            <p>
              <a
                className="underline hover:brightness-125 hover:decoration-sky-400"
                href="https://www.appdirect.com"
              >
                AppDirect
              </a>
              {' '}
              provides marketplace-as-a-service and monetisation for large
              enterprises such as Vodafone, Swisscom, and Deutsche Telekom.
            </p>

            <p>
              As a Senior Front-End Engineer, I built and technically designed
              complex monetisation features — mostly around the purchase flow
              — and customer-specific themes and functionality for those
              enterprise clients, working in React and Redux on a large
              application that we gradually split into smaller services.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto">
        <h2 className="text-2xl mb-1 mt-4 font-bold" id="mvs">
          <a className="hover:brightness-125" href="#mvs">
            Minerals Value Service, S&amp;P Global Platts (2014–2015)
          </a>
        </h2>

        <p className="mb-4 text-gray-500">
          <small>
            Front-End Engineer · Munich · AngularJS, Highcharts, Google Maps,
            SVG
          </small>
        </p>

        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-x-6">
          <div className="md:w-1/3">
            <img
              className="h-auto rounded shadow"
              alt="Minerals Value Service Project"
              src={mvs}
            />
          </div>

          <div className="md:w-2/3 space-y-4">
            <p>
              <strong>Minerals Value Service</strong>
              {' '}
              provides data and analytics for the iron ore industry: steel
              plants, mines, products, index prices, and value-in-use data
              that help users understand the market and spot trading
              opportunities.
            </p>

            <p>
              I built it as an AngularJS single-page application talking to
              JSON APIs, with interactive data visualisations in Highcharts,
              Google Maps, and SVG. The hard part was keeping the whole system
              smooth and filterable without losing the overview.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto">
        <h2 className="text-2xl mb-1 mt-4 font-bold" id="organisedminds">
          <a className="hover:brightness-125" href="#organisedminds">
            OrganisedMinds GmbH (2011–2014)
          </a>
        </h2>

        <p className="mb-4 text-gray-500">
          <small>
            Full-Stack Engineer · Karlsruhe · Ruby on Rails, jQuery,
            Backbone.js
          </small>
        </p>

        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-x-6">
          <div className="md:w-1/3">
            <img
              className="h-auto rounded shadow"
              alt="OrganisedMinds Application"
              src={organisedminds}
            />
          </div>

          <div className="md:w-2/3 space-y-4">
            <p>
              My first web development role: a small startup building a
              real-time business collaboration tool, similar to Trello. I
              built frontend and backend features with Ruby on Rails, jQuery,
              and Backbone.js, including advanced drag-and-drop functionality.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto">
        <h2 className="text-2xl mb-4 mt-4 font-bold" id="open-source">
          <a className="hover:brightness-125" href="#open-source">
            Open Source
          </a>
        </h2>

        <p className="mb-4">
          I authored several Vue and JavaScript libraries — together more than
          800 GitHub stars. They are archived now, but they were used in real
          products and taught me a lot about API design and maintainability.
        </p>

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
        </ul>

        <p className="mt-4">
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
      </section>

      <section className="container mx-auto">
        <h2 className="text-2xl mb-4 mt-4 font-bold" id="garmin">
          <a className="hover:brightness-125" href="#garmin">
            Current Project: Garmin Connect IQ App (2026)
          </a>
        </h2>

        <p>
          A watch app for Garmin devices, written in Monkey C with strict
          typing and automated tests, supporting 32 device profiles. I built
          it with agentic AI workflows — the same way I now approach frontend
          work: small verified steps, tests first, and a human reviewing every
          change. It is also good preparation for my upcoming frontend
          architect with AI training in Munich.
        </p>
      </section>
    </article>
  );
}
