import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import CandidateProfile from '../models/CandidateProfile.js';
import Company from '../models/Company.js';
import Job from '../models/Job.js';

dotenv.config();
await connectDB();

const seedData = async () => {
  try {
    await User.deleteMany();
    await CandidateProfile.deleteMany();
    await Company.deleteMany();
    await Job.deleteMany();

    const hash = await bcrypt.hash('Demo@1234', 10);

    const admin = await User.create({ name: 'Platform Admin', email: 'admin@portal.com', passwordHash: hash, role: 'Admin' });
    const recruiter = await User.create({ name: 'Rohan Sharma', email: 'recruiter@techcorp.com', passwordHash: hash, role: 'Recruiter' });
    const candidate = await User.create({ name: 'Aarav Verma', email: 'candidate@student.com', passwordHash: hash, role: 'Candidate' });

    await CandidateProfile.create({
      userId: candidate._id,
      phone: '+91 9876543210',
      education: 'BCA (2025–2028)',
      skills: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      experience: 'Built full-stack web projects and REST APIs',
      resumeUrl: 'https://example.com/sample-resume.pdf',
      links: { github: 'https://github.com/example', linkedin: 'https://linkedin.com/in/example' }
    });

    const company = await Company.create({
      ownerId: recruiter._id,
      name: 'NexaCloud Solutions',
      description: 'Cloud infrastructure and modern web engineering studio.',
      website: 'https://nexacloud.example.com',
      verificationStatus: 'Verified'
    });

    await Job.insertMany([
      {
        companyId: company._id,
        recruiterId: recruiter._id,
        title: 'Full-Stack Web Developer Intern',
        description: 'Build responsive React interfaces and Node.js REST APIs with our core product team.',
        type: 'Internship',
        workMode: 'Hybrid',
        location: 'Gurugram, Haryana',
        compensation: '₹18,000 / month',
        skills: ['React', 'Node.js', 'MongoDB'],
        eligibility: 'BCA / B.Tech Students',
        deadline: new Date('2026-12-31')
      },
      {
        companyId: company._id,
        recruiterId: recruiter._id,
        title: 'Frontend UI/UX Developer',
        description: 'Translate Figma designs into accessible Tailwind CSS components.',
        type: 'Full-Time',
        workMode: 'Remote',
        location: 'Remote (India)',
        compensation: '6.5 LPA',
        skills: ['React', 'Tailwind CSS', 'Figma'],
        eligibility: 'Graduates & Final Year Students',
        deadline: new Date('2026-12-25')
      }
    ]);

    console.log('Seed Data Created Successfully!');
    console.log('Admin: admin@portal.com / Demo@1234');
    console.log('Recruiter: recruiter@techcorp.com / Demo@1234');
    console.log('Candidate: candidate@student.com / Demo@1234');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();