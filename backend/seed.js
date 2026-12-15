const Testimonial = require('./models/Testimonial');

const items = [
  { name: 'Dhaval', place: 'Returning visitor', order: 1, text: 'I had my reading in 2003 and what the leaf said has been coming true ever since. I came back to know more.' },
  { name: 'Dr. Aravind Babu', place: 'Gachibowli', order: 2, text: 'I have been visiting since 1987 — about forty times. It has helped me many times, and sometimes it is surprisingly accurate.' },
  { name: 'Naveen Krishnan', place: 'Visitor', order: 3, text: 'The reading gave me clear direction about what to do and what to avoid. I recommend everyone to visit once.' },
  { name: 'M. Meenakshi Sundaram', place: 'Visitor', order: 4, text: 'The leaf spoke about details of my family members. I now feel hopeful about my future.' },
];

module.exports = async function seed() {
  if ((await Testimonial.countDocuments()) === 0) {
    await Testimonial.insertMany(items);
    console.log('Seeded testimonials');
  }
};
