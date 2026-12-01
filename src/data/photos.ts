// Real LeNoir Foundation photographs. Never swap these for stock or AI-generated images.
import libraryOpening from '../assets/images/real/library-opening.webp';
import libraryCrowd from '../assets/images/real/library-crowd.webp';
import libraryBanner from '../assets/images/real/library-banner.webp';
import classroomEmpty from '../assets/images/real/classroom-empty.webp';
import booksCelebration from '../assets/images/real/books-celebration.webp';
import teamGarden from '../assets/images/real/team-garden.webp';
import teamSchool from '../assets/images/real/team-school.webp';
import childrenVolunteers from '../assets/images/real/children-volunteers.webp';
import volunteerChild from '../assets/images/real/volunteer-child.webp';
import volunteersPlaque from '../assets/images/real/volunteers-plaque.webp';
import libraryShelves from '../assets/images/real/library-shelves.webp';
import libraryReading from '../assets/images/real/library-reading.webp';
import twoBoys from '../assets/images/real/two-boys.webp';
import pupilPortrait from '../assets/images/real/pupil-portrait.webp';
import booksTable from '../assets/images/real/books-table.webp';
import pupilsBooks from '../assets/images/real/pupils-books.webp';
import classroomBare from '../assets/images/real/classroom-bare.webp';
import pupilsWriting from '../assets/images/real/pupils-writing.webp';
import volunteerField from '../assets/images/real/volunteer-field.webp';
import youngPupil from '../assets/images/real/young-pupil.webp';

export const photos = {
  libraryOpening, libraryCrowd, libraryBanner, classroomEmpty, booksCelebration, teamGarden, teamSchool,
  childrenVolunteers, volunteerChild, volunteersPlaque, libraryShelves, libraryReading, twoBoys, pupilPortrait,
  booksTable, pupilsBooks, classroomBare, pupilsWriting, volunteerField, youngPupil,
};

export const photoAlt: Record<keyof typeof photos, string> = {
  libraryOpening: 'Children gathered outside a LeNoir Foundation Library',
  libraryCrowd: 'Pupils celebrating outside a LeNoir Foundation Library',
  libraryBanner: 'Children and volunteers at a LeNoir Foundation Library opening',
  classroomEmpty: 'An empty classroom with wooden desks and no computers',
  booksCelebration: 'Pupils holding up new books on the school field',
  teamGarden: 'LeNoir Foundation volunteers in matching T-shirts',
  teamSchool: 'LeNoir Foundation volunteers outside a partner primary school',
  childrenVolunteers: 'Volunteers and pupils outside a school building',
  volunteerChild: 'A volunteer with pupils outside a classroom',
  volunteersPlaque: 'Volunteers and pupils beside a library plaque',
  libraryShelves: 'A volunteer looking along newly stocked library shelves',
  libraryReading: 'A volunteer sitting in front of library shelves',
  twoBoys: 'Two smiling pupils',
  pupilPortrait: 'A pupil on the school field',
  booksTable: 'A teacher with donated exercise books and learning materials',
  pupilsBooks: 'Pupils at their desks with new exercise books',
  classroomBare: 'A bare classroom with wooden benches and a chalkboard',
  pupilsWriting: 'Pupils working in their exercise books',
  volunteerField: 'A LeNoir Foundation volunteer on a site visit',
  youngPupil: 'A young pupil holding a book',
};
