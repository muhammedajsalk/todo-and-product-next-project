import axios from 'axios'


export async function GET() {
    try {
        const res =await axios.get("http://localhost:5000/todos");
        const todos = res.data;
        console.log(todos)
        return todos
    } catch (error) {
        console.error("Error creating todo:", error);
        throw error;
    }
}


export async function POST(request) {
    try {
        const body = await request.json();
        const res = await axios.post("http://localhost:5000/todos", body, {
            headers: {
                "Content-Type": "application/json",
            },
        });
        return res.data;
    } catch (error) {
        console.error("Error creating todo:", error);
        throw error;
    }
}