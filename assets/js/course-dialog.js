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
    var coursesById = Object.create(null);
    Array.prototype.forEach.call(courseListElements, function (courseList) {
        var group = courseList.getAttribute('data-course-group');
        if (!group || courseLists[group]) {
            throw new Error('Coursework groups must have unique identifiers.');
        }
        courseLists[group] = courseList;
    });

    function showCourse(course) {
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

        if (!dialog.open) {
            dialog.showModal();
        }
    }

    courses.forEach(function (course) {
        var courseList = courseLists[course.group];
        if (!courseList) {
            throw new Error('Course structure has no matching coursework group: ' + course.name);
        }
        var courseHash = encodeURIComponent(course.id);
        if (!course.id || coursesById[courseHash]) {
            throw new Error('Course structures must have unique identifiers.');
        }
        coursesById[courseHash] = course;

        var link = document.createElement('a');
        link.className = 'course-link';
        link.href = '#course/' + courseHash;
        link.textContent = course.name;
        link.setAttribute('aria-haspopup', 'dialog');

        courseList.appendChild(link);
    });

    closeButton.addEventListener('click', function () {
        dialog.close();
    });

    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    function showCourseFromHash() {
        var prefix = '#course/';
        var hash = window.location.hash;
        if (hash.indexOf(prefix) !== 0) {
            if (dialog.open) {
                dialog.close();
            }
            return;
        }

        var course = coursesById[hash.slice(prefix.length)];
        if (course) {
            showCourse(course);
        } else if (dialog.open) {
            dialog.close();
        }
    }

    window.addEventListener('hashchange', showCourseFromHash);
    dialog.addEventListener('close', function () {
        if (window.location.hash.indexOf('#course/') === 0) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
    });

    showCourseFromHash();
})();
