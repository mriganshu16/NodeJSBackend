Building a course rating service
*Create a course
* Get all courses
* Get a course by id
* Update a course ==>PATCH
* Replace a course ==>PUT
* get average rating of a course
* Rate a course

Resource : Course
Application Context : courses-service
version v1


1. Creating a course
POST           /courses
body: CourseObject

2. Get all courses
GET     /courses

3. Get a course by id 
GET /courses/{id}

4. Update a course
PATCH /courses/{Id}
UpdateCourseObject

5. Get average rating of a course
GET /courses/{Id}/ratings  ==> decently good API endpoint
GET /courses/{Id}/average-ratings

GET /courses/{Id}/ratings?type=avg
GET /ratings?courseId={courseId}
