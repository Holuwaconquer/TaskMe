import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useFormik } from 'formik'

const Dashboard = () => {
  const userToken = localStorage.getItem('userToken');
  const [userId, setUserId] = useState(null);
  const [userTodo, setUserTodo] = useState([]);
  const [editingTodoId, setEditingTodoId] = useState(null); // ✅ track editing state

  if (!userToken) {
    window.location.href = '/login';
  }

  useEffect(() => {
    axios.get('http://localhost:5000/user/dashboard', {
      headers: {
        'Authorization': `Bearer ${userToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    })
      .then((res) => {
        if (res.status === 200) {
          setUserId(res.data.user._id);
          setUserTodo(res.data.user.todoList || []);
        } else {
          window.location.href = '/login';
        }
      }).catch((err) => {
        console.log('error validating token:', err);
        if (err.status === 401) {
          window.location.href = '/login';
        }
      })
  }, [userTodo])

  const formik = useFormik({
    initialValues: {
      title: '',
      description: '',
    },
    enableReinitialize: true, // ✅ allow values to reset when editing
    onSubmit: (values, { resetForm }) => {
      if (editingTodoId) {
        // ✅ UPDATE TODO
        console.log(values);
        
        axios.put(`http://localhost:5000/user/updateTodo/${userId}`, {
          todoId: editingTodoId,
          ...values
        })
          .then((res) => {
            if (res.status === 200) {
              console.log('Todo updated successfully:', res.data);
              setUserTodo(userTodo.map(todo =>
                todo._id === editingTodoId ? { ...todo, ...values } : todo
              ));
              setEditingTodoId(null);
              resetForm();
            }
          })
          .catch((err) => {
            console.error('Error updating todo:', err);
          });
      } else {
        // ✅ ADD TODO
        axios.put(`http://localhost:5000/user/addTodo/${userId}`, values)
          .then((res) => {
            if (res.status === 200) {
              console.log('Todo added successfully:', res.data);
              setUserTodo(res.data.user.todoList);
              resetForm();
            }
          })
          .catch((err) => {
            console.error('Error adding todo:', err);
          });
      }
    }
  });

  const handleDeleteTodo = (todoId) => {
    axios.put(`http://localhost:5000/user/deleteTodo/${userId}`, { todoId })
      .then((res) => {
        if (res.status === 200) {
          console.log('Todo deleted successfully:', res.data);
          setUserTodo(userTodo.filter(todo => todo._id !== todoId));
        }
      })
      .catch((err) => {
        console.error('Error deleting todo:', err);
      });
  }

  const handleEditTodo = (todo) => {
    formik.setValues({
      title: todo.title,
      description: todo.description
    });
    setEditingTodoId(todo._id); 
  }

  return (
    <div className='w-full h-screen flex flex-col items-center justify-center'>
      <h1 className='text-2xl font-bold mb-4'>User Dashboard</h1>
      <div className='w-full max-w-md mb-6'>
        <form onSubmit={formik.handleSubmit} className='flex flex-col'>
          <input
            type="text"
            name='title'
            placeholder="Todo Title"
            className="border p-2 w-full mb-2"
            onChange={formik.handleChange}
            value={formik.values.title}
          />
          <textarea
            name='description'
            placeholder="Todo Description"
            className="border p-2 w-full mb-2"
            onChange={formik.handleChange}
            value={formik.values.description}
          ></textarea>
          <button type="submit" className="bg-blue-500 text-white p-2">
            {editingTodoId ? 'Update Todo' : 'Add Todo'} {/* ✅ dynamic button text */}
          </button>
        </form>
      </div>

      <div className='w-full max-w-md'>
        <h2 className='text-xl font-semibold mb-2'>Your Todos</h2>
        {userTodo.length > 0 && (
          <ul className='list-disc pl-5'>
            {userTodo.map((todo, index) => (
              <li key={index} className='mb-2'>
                <h3 className='font-semibold'>{todo.title}</h3>
                <p>{todo.description}</p>
                <div className='flex gap-4'>
                  <button
                    className='text-white p-2 bg-green-500'
                    onClick={() => handleEditTodo(todo)}
                  >
                    Edit
                  </button>
                  <button
                    className='text-white p-2 bg-amber-800'
                    onClick={() => handleDeleteTodo(todo._id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Dashboard
