const Job = require('../models/Job');

// Job post karo
exports.createJob = async (req, res) => {
  try {
    const { title, description, salary, city, pincode, skills } = req.body;

    const job = new Job({
      title,
      description,
      salary,
      location: { city, pincode },
      skills: skills.split(','),
      employer: req.userId
    });

    await job.save();
    res.status(201).json({ message: 'Job post ho gayi! 🎉', job });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Saari jobs dekho
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'open' })
      .populate('employer', 'name email phone location')
      .sort({ createdAt: -1 });

    res.json({ jobs });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Job pe apply karo
exports.applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job nahi mili!' });
    }

    if (job.applicants.includes(req.userId)) {
      return res.status(400).json({ message: 'Pehle se apply kar chuke ho!' });
    }

    job.applicants.push(req.userId);
    await job.save();

    res.json({ message: 'Apply ho gaya! 🎉' });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};