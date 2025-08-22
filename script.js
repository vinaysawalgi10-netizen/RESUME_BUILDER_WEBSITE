 let experienceCount = 1;
        let educationCount = 1;

        // Template switching with enhanced animations
        document.querySelectorAll('.template-option').forEach(option => {
            option.addEventListener('click', function() {
                document.querySelectorAll('.template-option').forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');
                
                const template = this.dataset.template;
                const preview = document.getElementById('resumePreview');
                
                // Add morphing animation
                preview.style.transform = 'scale(0.95) rotateY(5deg)';
                preview.style.opacity = '0.7';
                
                setTimeout(() => {
                    preview.className = `resume-preview template-${template}`;
                    preview.style.transform = 'scale(1) rotateY(0deg)';
                    preview.style.opacity = '1';
                }, 200);
            });
        });

        // Enhanced form animations
        function animateFormSection(section, index) {
            section.style.setProperty('--section-index', index);
            section.classList.add('form-section-animate');
        }

        // Initialize form section animations
        document.querySelectorAll('.form-section').forEach((section, index) => {
            animateFormSection(section, index);
        });

        // Animate skill tags
        function animateSkills() {
            const skills = document.querySelectorAll('.skill-tag');
            skills.forEach((skill, index) => {
                skill.style.setProperty('--skill-index', index);
            });
        }

        // Animate experience/education items
        function animateItems() {
            const items = document.querySelectorAll('.experience-item, .education-item');
            items.forEach((item, index) => {
                item.style.setProperty('--item-index', index);
            });
        }

        // Real-time updates
        function updatePreview() {
            // Personal info
            document.getElementById('previewName').textContent = document.getElementById('fullName').value || 'Your Name';
            document.getElementById('previewTitle').textContent = document.getElementById('title').value || 'Your Professional Title';
            document.getElementById('previewEmail').textContent = document.getElementById('email').value || 'email@example.com';
            document.getElementById('previewPhone').textContent = document.getElementById('phone').value || '+1 (555) 123-4567';
            document.getElementById('previewLocation').textContent = document.getElementById('location').value || 'City, State';
            document.getElementById('previewLinkedIn').textContent = document.getElementById('linkedin').value || 'LinkedIn Profile';

            // Summary
            document.getElementById('previewSummary').textContent = document.getElementById('summary').value || 'Your professional summary will appear here...';

            // Experience
            updateExperiencePreview();

            // Education
            updateEducationPreview();

            // Skills
            updateSkillsPreview();
        }

        function updateExperiencePreview() {
            const container = document.getElementById('previewExperience');
            const entries = document.querySelectorAll('.experience-entry');
            container.innerHTML = '';

            entries.forEach(entry => {
                const title = entry.querySelector('.exp-title').value;
                const company = entry.querySelector('.exp-company').value;
                const duration = entry.querySelector('.exp-duration').value;
                const description = entry.querySelector('.exp-description').value;

                if (title || company || duration || description) {
                    const expDiv = document.createElement('div');
                    expDiv.className = 'experience-item';
                    expDiv.innerHTML = `
                        <div class="item-header">
                            <div class="item-title">${title || 'Job Title'}</div>
                            <div class="item-date">${duration || 'Duration'}</div>
                        </div>
                        <div class="item-company">${company || 'Company Name'}</div>
                        <div class="item-description">${description || 'Job description and achievements...'}</div>
                    `;
                    container.appendChild(expDiv);
                }
            });
        }

        function updateEducationPreview() {
            const container = document.getElementById('previewEducation');
            const entries = document.querySelectorAll('.education-entry');
            container.innerHTML = '';

            entries.forEach(entry => {
                const degree = entry.querySelector('.edu-degree').value;
                const institution = entry.querySelector('.edu-institution').value;
                const year = entry.querySelector('.edu-year').value;

                if (degree || institution || year) {
                    const eduDiv = document.createElement('div');
                    eduDiv.className = 'education-item';
                    eduDiv.innerHTML = `
                        <div class="item-header">
                            <div class="item-title">${degree || 'Degree'}</div>
                            <div class="item-date">${year || 'Year'}</div>
                        </div>
                        <div class="item-company">${institution || 'Institution'}</div>
                    `;
                    container.appendChild(eduDiv);
                }
            });
        }

        function updateSkillsPreview() {
            const container = document.getElementById('previewSkills');
            const skillsText = document.getElementById('skills').value;
            container.innerHTML = '';

            if (skillsText) {
                const skills = skillsText.split(',').map(skill => skill.trim()).filter(skill => skill);
                skills.forEach((skill, index) => {
                    const skillDiv = document.createElement('div');
                    skillDiv.className = 'skill-tag';
                    skillDiv.textContent = skill;
                    skillDiv.style.setProperty('--skill-index', index);
                    container.appendChild(skillDiv);
                });
            }
        }

        function addExperience() {
            experienceCount++;
            const container = document.getElementById('experienceContainer');
            const expDiv = document.createElement('div');
            expDiv.className = 'experience-entry';
            expDiv.innerHTML = `
                <div class="form-group">
                    <label>Job Title</label>
                    <input type="text" class="exp-title" placeholder="Job Title">
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" class="exp-company" placeholder="Company Name">
                </div>
                <div class="form-group">
                    <label>Duration</label>
                    <input type="text" class="exp-duration" placeholder="Jan 2020 - Dec 2021">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea class="exp-description" placeholder="Key responsibilities and achievements..."></textarea>
                    <button type="button" class="remove-btn" onclick="removeExperience(this)">Remove</button>
                </div>
            `;
            container.appendChild(expDiv);
            attachInputListeners();
        }

        function removeExperience(button) {
            button.closest('.experience-entry').remove();
            updatePreview();
        }

        function addEducation() {
            educationCount++;
            const container = document.getElementById('educationContainer');
            const eduDiv = document.createElement('div');
            eduDiv.className = 'education-entry';
            eduDiv.innerHTML = `
                <div class="form-group">
                    <label>Degree</label>
                    <input type="text" class="edu-degree" placeholder="Degree">
                </div>
                <div class="form-group">
                    <label>Institution</label>
                    <input type="text" class="edu-institution" placeholder="Institution">
                </div>
                <div class="form-group">
                    <label>Year</label>
                    <input type="text" class="edu-year" placeholder="2016 - 2020">
                    <button type="button" class="remove-btn" onclick="removeEducation(this)">Remove</button>
                </div>
            `;
            container.appendChild(eduDiv);
            attachInputListeners();
        }

        function removeEducation(button) {
            button.closest('.education-entry').remove();
            updatePreview();
        }

        function attachInputListeners() {
            document.querySelectorAll('input, textarea').forEach(input => {
                input.removeEventListener('input', updatePreview);
                input.addEventListener('input', updatePreview);
            });
        }

        function downloadResume() {
            const originalTitle = document.title;
            const name = document.getElementById('fullName').value || 'Resume';
            document.title = `${name} - Resume`;
            
            // Hide sidebar and adjust layout for printing
            const sidebar = document.querySelector('.sidebar');
            const header = document.querySelector('.header');
            const originalDisplay = sidebar.style.display;
            const originalHeaderDisplay = header.style.display;
            
            sidebar.style.display = 'none';
            header.style.display = 'none';
            
            // Trigger print
            window.print();
            
            // Restore original layout
            setTimeout(() => {
                sidebar.style.display = originalDisplay;
                header.style.display = originalHeaderDisplay;
                document.title = originalTitle;
            }, 100);
        }

        // Initialize
        attachInputListeners();
        updatePreview();

        // Add some sample data
        document.getElementById('fullName').value = 'Alex Johnson';
        document.getElementById('title').value = 'Full Stack Developer';
        document.getElementById('email').value = 'alex.johnson@email.com';
        document.getElementById('phone').value = '+1 (555) 123-4567';
        document.getElementById('location').value = 'San Francisco, CA';
        document.getElementById('linkedin').value = 'linkedin.com/in/alexjohnson';
        document.getElementById('summary').value = 'Experienced full stack developer with 5+ years of expertise in building scalable web applications. Proficient in modern JavaScript frameworks, cloud technologies, and agile development practices.';
        document.querySelector('.exp-title').value = 'Senior Full Stack Developer';
        document.querySelector('.exp-company').value = 'TechCorp Inc.';
        document.querySelector('.exp-duration').value = 'Jan 2021 - Present';
        document.querySelector('.exp-description').value = 'Led development of customer-facing web applications serving 100K+ users. Implemented microservices architecture reducing system response time by 40%. Mentored junior developers and established coding standards.';
        document.querySelector('.edu-degree').value = 'Bachelor of Science in Computer Science';
        document.querySelector('.edu-institution').value = 'University of California, Berkeley';
        document.querySelector('.edu-year').value = '2016 - 2020';
        document.getElementById('skills').value = 'JavaScript, React, Node.js, Python, AWS, Docker, MongoDB, PostgreSQL, Git, Agile/Scrum';
        
        updatePreview();