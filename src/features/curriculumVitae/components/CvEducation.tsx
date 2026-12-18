import CvSection from './CvSection';
import EducationSection from './EducationSection';

export default function CvEducation() {
  return (
    <CvSection title="Education & Training">
      <EducationSection
        schoolName="Frontend Architect with AI — training"
        fieldAndPeriod="Munich, Germany – upcoming"
      />

      <EducationSection
        schoolName="Brno University of Technology"
        fieldAndPeriod="Information Technology studies – Brno, Czech Republic – 2005 to 2006"
      />

      <EducationSection
        schoolName="Industrial High School"
        fieldAndPeriod="Mechanical Engineering CAD/CAM, high school diploma – Teplice, Czech Republic – 2001 to 2005"
      />
    </CvSection>
  );
}
