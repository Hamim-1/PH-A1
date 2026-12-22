
function multiplyValue(value: number, multiplier?: number): number {
    if (value < 1) {
        return 0
    } else {
        if (multiplier) {
            return value * multiplier
        }
        return value * 2;
    }
}



function processInput(value: string | number | boolean): string | number {
    if (typeof value === "number") {
        return value * 10
    } else if (typeof value === "boolean") {
        if (value) {
            return "Active"
        } return "Inactive"
    } else {
        return value.trim().toLowerCase();
    }
}



function formatCoordinate(location: readonly [number, number, string]): string {
    return `Location: ${location[2]} (${location[0]}, ${location[1]})`
}


function concatenateArrays<T>(...arrays: T[][]): T[] {

    let singleArray: T[] = [];
    arrays.forEach(array => {
        singleArray.push(...array)
    })
    return singleArray
}

interface Course {
    title: string;
    students: number;
    isPublished: boolean;
}
function getPopularCourses(courses: Course[], minStudents: number): Course[] {

    const filteredCouses = courses.filter(course => course.isPublished && course.students >= minStudents)

    return filteredCouses;
}


function pluckValues<T, K extends keyof T>(array: T[], key: K): T[K][] {
    const result = array.map(obj => {
        return obj[key];
    })
    return result;
}



class Employee {
    constructor(protected name: string, private baseSalary: number) {

    }
    getDetails() {
        return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;

    }
}

class Manager extends Employee {
    constructor(name: string, baseSalary: number, private department: string) {

        super(name, baseSalary);
    }
    getRoleInfo() {
        return `Manager of ${this.department}: ${this.name}`;
    }
}



async function validateAgeAsync(age: number): Promise<string> {
    const promise = new Promise<string>((resolve, reject) => {
        if (age >= 18) {
            setTimeout(() => {
                resolve("Access Granted")
            }, 1000)
        } else {
            reject(new Error("Access Denied: Must be 18 or older"));
        }


    })
    return promise;
}



