import CvSection from './CvSection';
import EmployerSection from './EmployerSection';

export default function CvEmploymentHistory() {
  return (
    <CvSection title="Employment History">
      <EmployerSection
        employerName="Hewlett Packard Enterprise"
        period="Senior Cloud Engineer (Front-End) – Munich, Germany – Jun 2021 to Nov 2025"
      >
        <ul className="list-disc ml-5 space-y-1">
          <li>
            Developed the next-generation UI for HPE Ezmeral Data Fabric,
            HPE&apos;s edge-to-cloud data platform, using TypeScript, React,
            Redux, and the Grommet design system.
          </li>
          <li>
            Designed and delivered enterprise-scale features with a focus on
            usability, performance, maintainability, and frontend
            architecture, collaborating across engineering teams.
          </li>
          <li>
            Contributed to code quality and development practices; supported
            full-stack work including backend APIs, build pipelines, and
            deployment tooling.
          </li>
        </ul>
      </EmployerSection>

      <EmployerSection
        employerName="Xempus AG"
        period="Senior Front-End Engineer – Munich, Germany – Apr 2018 to May 2021"
      >
        <ul className="list-disc ml-5 space-y-1">
          <li>
            Developed and maintained features for the Xempus occupational
            pensions platform using Vue.js, TypeScript, and Vuetify.
          </li>
          <li>
            Contributed to the frontend architecture, including the adoption
            and evolution of a micro-frontend architecture and a reusable
            design system.
          </li>
          <li>
            Collaborated on scalable, containerised services using Docker and
            Kubernetes.
          </li>
        </ul>
      </EmployerSection>

      <EmployerSection
        employerName="AppDirect, Inc."
        period="Senior Front-End Engineer – Munich, Germany – Oct 2015 to Feb 2018"
      >
        <ul className="list-disc ml-5 space-y-1">
          <li>
            Developed React monetisation features and customer-specific themes
            and functionality for enterprise clients including Vodafone,
            Swisscom, and Deutsche Telekom.
          </li>
        </ul>
      </EmployerSection>

      <EmployerSection
        employerName="S&amp;P Global Platts"
        period="Front-End Engineer – Munich, Germany – Aug 2014 to Sep 2015"
      >
        <ul className="list-disc ml-5 space-y-1">
          <li>
            Built the Minerals Value Service, an AngularJS single-page
            application with JSON APIs and interactive data visualisations
            using Highcharts, Google Maps, and SVG.
          </li>
        </ul>
      </EmployerSection>

      <EmployerSection
        employerName="OrganisedMinds GmbH"
        period="Full-Stack Engineer – Karlsruhe, Germany – Mar 2011 to Jul 2014"
      >
        <ul className="list-disc ml-5 space-y-1">
          <li>
            Built frontend and backend features for an early-stage real-time
            web product with Ruby on Rails, jQuery, and Backbone.js, including
            advanced drag-and-drop functionality.
          </li>
        </ul>
      </EmployerSection>

      <EmployerSection
        employerName="Eaton Industries s.r.o."
        period="CAD Designer – Chomutov, Czech Republic – Nov 2006 to Aug 2010"
      >
        <ul className="list-disc ml-5 space-y-1">
          <li>
            Designed manufacturing tools and gauges in CATIA V5; supported
            plant layout planning and production process improvements.
          </li>
        </ul>
      </EmployerSection>
    </CvSection>
  );
}
