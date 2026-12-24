import { defineField, defineType } from 'sanity';

const SECTION_LABELS: Record<string, string> = {
  history: 'History',
  science: 'Science and Life',
  business: 'Business & Finance',
  biographies: 'Biographies',
  fiction: 'Fiction',
};

// A curated book in the Hillestad Andersen Brothers Library (/uncles-library).
export const libraryBook = defineType({
  name: 'libraryBook',
  type: 'document',
  title: 'Library Book',
  description:
    'A book in the Hillestad Andersen Brothers Library at /uncles-library, with a description, gift year, and personal note from Uncle Magnus.',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      description: 'Optional subtitle shown on the bookplate.',
    }),
    defineField({
      name: 'author',
      type: 'string',
      title: 'Author',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'section',
      type: 'string',
      title: 'Section',
      options: {
        list: [
          { title: 'History', value: 'history' },
          { title: 'Science and Life', value: 'science' },
          { title: 'Business & Finance', value: 'business' },
          { title: 'Biographies', value: 'biographies' },
          { title: 'Fiction', value: 'fiction' },
        ],
        layout: 'radio',
      },
      initialValue: 'business',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'giftYear',
      type: 'number',
      title: 'Gift year',
      description: 'Year the book was gifted (e.g. 2024, 2025, 2026). Powers the year filter.',
      validation: (Rule) => Rule.integer().min(2000).max(2100),
    }),
    defineField({
      name: 'publishedYear',
      type: 'string',
      title: 'Published year',
      description: 'Original publication year (e.g. "2014" or "5th c. BC"). Optional.',
    }),
    defineField({
      name: 'pages',
      type: 'number',
      title: 'Pages',
      description: 'Approximate page count. Optional.',
      validation: (Rule) => Rule.integer().min(1).max(5000),
    }),
    defineField({
      name: 'description',
      type: 'text',
      title: 'Description',
      rows: 3,
      description: 'Short summary of what the book is about.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'whyWorthReading',
      type: 'text',
      title: 'Why it is worth reading',
      rows: 4,
      description: 'Personal note from Uncle Magnus on why this book earned a spot on the shelf.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'url',
      type: 'url',
      title: 'Link',
      description: 'Optional link (e.g. Amazon or Goodreads).',
    }),
    defineField({
      name: 'spineColor',
      type: 'string',
      title: 'Spine color (hex)',
      description: 'Optional hex color for the bookshelf spine (e.g. #7a3524). Defaults to the section palette.',
      validation: (Rule) =>
        Rule.custom((val) => {
          if (!val) return true;
          return /^#[0-9a-fA-F]{6}$/.test(val) || 'Use a 6-digit hex color like #7a3524';
        }),
    }),
    defineField({
      name: 'order',
      type: 'number',
      title: 'Sort order',
      description: 'Optional manual ordering within a section (lower numbers appear first).',
    }),
  ],
  orderings: [
    {
      name: 'giftYearDesc',
      title: 'Gift year (newest first)',
      by: [
        { field: 'giftYear', direction: 'desc' },
        { field: 'title', direction: 'asc' },
      ],
    },
    {
      name: 'sectionAsc',
      title: 'By section',
      by: [
        { field: 'section', direction: 'asc' },
        { field: 'title', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author',
      section: 'section',
      giftYear: 'giftYear',
    },
    prepare: ({ title, author, section, giftYear }) => ({
      title,
      subtitle: [
        giftYear ? `Gift ${giftYear}` : null,
        SECTION_LABELS[section] ?? section,
        author,
      ]
        .filter(Boolean)
        .join(' · '),
    }),
  },
});
