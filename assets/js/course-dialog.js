(function () {
    var courses = window.courseStructures;
    var courseListElements = document.querySelectorAll('[data-course-group]');
    var dialog = document.getElementById('courseDialog');
    var title = document.getElementById('courseTitle');
    var content = document.getElementById('courseContent');
    var closeButton = document.getElementById('courseClose');

    if (!Array.isArray(courses) || !courseListElements.length || !dialog || !title || !content || !closeButton) {
        throw new Error('Course structures could not be initialized.');
    }

    var courseLists = Object.create(null);
    Array.prototype.forEach.call(courseListElements, function (courseList) {
        var group = courseList.getAttribute('data-course-group');
        if (!group || courseLists[group]) {
            throw new Error('Coursework groups must have unique identifiers.');
        }
        courseLists[group] = courseList;
    });

    courses.forEach(function (course) {
        var courseList = courseLists[course.group];
        if (!courseList) {
            throw new Error('Course structure has no matching coursework group: ' + course.name);
        }

        var button = document.createElement('button');
        button.className = 'course-link';
        button.type = 'button';
        button.textContent = course.name;
        button.setAttribute('aria-haspopup', 'dialog');

        button.addEventListener('click', function () {
            title.textContent = course.name;
            content.replaceChildren();

            course.sections.forEach(function (courseSection) {
                var section = document.createElement('section');
                var heading = document.createElement('h4');
                var topicList = document.createElement('ul');

                section.className = 'course-section';
                heading.textContent = courseSection.title;
                courseSection.topics.forEach(function (topic) {
                    var item = document.createElement('li');
                    item.textContent = topic;
                    topicList.appendChild(item);
                });

                section.appendChild(heading);
                section.appendChild(topicList);
                content.appendChild(section);
            });

            dialog.showModal();
        });

        courseList.appendChild(button);
    });

    closeButton.addEventListener('click', function () {
        dialog.close();
    });

    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });
})();
