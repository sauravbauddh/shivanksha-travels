import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'travelPackage',
  title: 'Travel Package',
  type: 'document',
  groups: [
    { name: 'hindi', title: 'हिंदी (Hindi)' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Package Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(1000),
    }),
    defineField({
      name: 'titleHi',
      title: 'Package title in Hindi',
      type: 'string',
      group: 'hindi',
    }),
    defineField({
      name: 'descriptionHi',
      title: 'Short description in Hindi',
      type: 'text',
      rows: 3,
      group: 'hindi',
    }),
    defineField({
      name: 'durationHi',
      title: 'Duration in Hindi (e.g. "9 रात / 10 दिन")',
      type: 'string',
      group: 'hindi',
    }),
    defineField({
      name: 'route',
      title: 'Route (e.g. "Haridwar · Kedarnath · Badrinath")',
      type: 'string',
    }),
    defineField({
      name: 'routeHi',
      title: 'Route in Hindi',
      type: 'string',
      group: 'hindi',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Char Dham', value: 'chardham' },
          { title: 'Uttarakhand', value: 'uk' },
          { title: 'Himachal', value: 'hp' },
        ],
        layout: 'radio',
      },
      description: 'Used for the filters on the Packages page. Left empty, it is guessed from the title.',
    }),
    defineField({
      name: 'guides',
      title: 'Destination guides on this route',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          'yamunotri','gangotri','kedarnath','badrinath','tungnath','chopta','auli','haridwar','rishikesh','devprayag','valley-of-flowers','manali',
        ].map((v) => ({ title: v, value: v })),
      },
      description: 'Links the package to the destination guide pages. Left empty, it is guessed from the itinerary.',
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Image Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative Text',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'duration',
      title: 'Duration (e.g., "5 Days / 4 Nights")',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'rating',
      title: 'Rating (0-5)',
      type: 'number',
      validation: (Rule) => Rule.min(0).max(5).precision(1),
    }),
    defineField({
      name: 'price',
      title: 'Starting Price',
      type: 'number',
      validation: (Rule) => Rule.positive(),
    }),
    defineField({
      name: 'destinations',
      title: 'Destinations',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'destination' }] }],
    }),
    defineField({
      name: 'highlights',
      title: 'Package Highlights',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'inclusions',
      title: 'Inclusions',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'exclusions',
      title: 'Exclusions',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'inclusionsHi',
      title: 'Inclusions in Hindi (same order as English)',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'hindi',
    }),
    defineField({
      name: 'exclusionsHi',
      title: 'Exclusions in Hindi (same order as English)',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'hindi',
    }),
    defineField({
      name: 'itinerary',
      title: 'Day-wise Itinerary',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'itineraryDay',
          title: 'Day',
          fields: [
            {
              name: 'dayNumber',
              title: 'Day Number',
              type: 'number',
              validation: (Rule) => Rule.required().positive().integer(),
            },
            {
              name: 'title',
              title: 'Day Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
              description:
                'e.g., "Arrival in Dehradun & Transfer to Mussoorie"',
            },
            {
              name: 'description',
              title: 'Day Description',
              type: 'text',
              rows: 5,
              validation: (Rule) => Rule.required(),
              description: 'Detailed description of activities for this day',
            },
            { name: 'titleHi', title: 'Day title in Hindi', type: 'string' },
            { name: 'descriptionHi', title: 'Day description in Hindi', type: 'text', rows: 5 },
            {
              name: 'meals',
              title: 'Meals Included',
              type: 'array',
              of: [{ type: 'string' }],
              options: {
                list: [
                  { title: 'Breakfast', value: 'breakfast' },
                  { title: 'Lunch', value: 'lunch' },
                  { title: 'Dinner', value: 'dinner' },
                ],
              },
            },
            {
              name: 'accommodation',
              title: 'Accommodation Type',
              type: 'string',
              description: 'Optional: e.g., "Hotel", "Camp", "Guesthouse"',
            },
          ],
          preview: {
            select: {
              dayNumber: 'dayNumber',
              title: 'title',
            },
            prepare(selection) {
              const { dayNumber, title } = selection;
              return {
                title: `Day ${dayNumber}: ${title}`,
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: 'featured',
      title: 'Featured Package',
      type: 'boolean',
      description: 'Display this package on the homepage',
      initialValue: false,
    }),
    defineField({
      name: 'seo',
      title: 'SEO Settings',
      type: 'object',
      fields: [
        {
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string',
          validation: (Rule) => Rule.max(60),
        },
        {
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.max(160),
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
      subtitle: 'duration',
    },
  },
});
