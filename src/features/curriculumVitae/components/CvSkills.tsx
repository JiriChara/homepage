import CvSection from './CvSection';
import Skill from './Skill';

const skillGroups = [
  {
    group: 'Frontend',
    skills: [
      { skill: 'TypeScript', strong: true },
      { skill: 'JavaScript', strong: true },
      { skill: 'React', strong: true },
      { skill: 'Vue.js', strong: true },
      { skill: 'Redux', strong: false },
      { skill: 'HTML5/CSS3', strong: false },
      { skill: 'TailwindCSS', strong: false },
      { skill: 'SPA/PWA', strong: false },
      { skill: 'AngularJS', strong: false },
    ],
  },
  {
    group: 'Architecture',
    skills: [
      { skill: 'Frontend Architecture', strong: true },
      { skill: 'Design Systems', strong: true },
      { skill: 'Micro Frontends', strong: true },
      { skill: 'Performance', strong: false },
      { skill: 'Maintainability', strong: false },
    ],
  },
  {
    group: 'AI',
    skills: [
      { skill: 'AI-Assisted Development', strong: true },
      { skill: 'Agentic AI Workflows', strong: false },
    ],
  },
  {
    group: 'Quality & Tooling',
    skills: [
      { skill: 'TDD', strong: true },
      { skill: 'Vitest', strong: false },
      { skill: 'Jest', strong: false },
      { skill: 'Git', strong: false },
      { skill: 'CI/CD', strong: false },
      { skill: 'Vite', strong: false },
      { skill: 'Agile', strong: false },
    ],
  },
  {
    group: 'Backend & DevOps',
    skills: [
      { skill: 'Node.js', strong: false },
      { skill: 'REST APIs', strong: false },
      { skill: 'PostgreSQL', strong: false },
      { skill: 'MongoDB', strong: false },
      { skill: 'Ruby on Rails', strong: false },
      { skill: 'Docker', strong: false },
      { skill: 'Kubernetes', strong: false },
      { skill: 'Linux', strong: false },
    ],
  },
];

export default function CvSkills() {
  return (
    <CvSection title="Skills">
      {skillGroups.map(({ group, skills }) => (
        <div key={group}>
          <h4 className="font-bold mb-2">{group}</h4>

          <div className="space-y-2">
            {skills.map(({ skill, strong }) => (
              <Skill
                key={skill}
                strong={strong}
              >
                {skill}
              </Skill>
            ))}
          </div>
        </div>
      ))}
    </CvSection>
  );
}
