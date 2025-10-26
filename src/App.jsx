import { useState } from 'react'
import './App.css'

function App() {
  const [rooms, setRooms] = useState([
    { id: 1, name: 'Room 101', capacity: 4, occupants: [] },
    { id: 2, name: 'Room 102', capacity: 2, occupants: [] },
  ])
  const [students, setStudents] = useState([
    { id: 1, name: 'Alice Johnson', roomId: null },
    { id: 2, name: 'Bob Smith', roomId: null },
    { id: 3, name: 'Charlie Brown', roomId: null },
  ])
  const [newRoomName, setNewRoomName] = useState('')
  const [newRoomCapacity, setNewRoomCapacity] = useState(1)
  const [newStudentName, setNewStudentName] = useState('')

  const addRoom = () => {
    if (newRoomName.trim()) {
      const newRoom = {
        id: rooms.length + 1,
        name: newRoomName,
        capacity: newRoomCapacity,
        occupants: []
      }
      setRooms([...rooms, newRoom])
      setNewRoomName('')
      setNewRoomCapacity(1)
    }
  }

  const addStudent = () => {
    if (newStudentName.trim()) {
      const newStudent = {
        id: students.length + 1,
        name: newStudentName,
        roomId: null
      }
      setStudents([...students, newStudent])
      setNewStudentName('')
    }
  }

  const assignStudentToRoom = (studentId, roomId) => {
    const room = rooms.find(r => r.id === roomId)
    if (room && room.occupants.length < room.capacity) {
      setStudents(students.map(s => s.id === studentId ? { ...s, roomId } : s))
      setRooms(rooms.map(r => r.id === roomId ? { ...r, occupants: [...r.occupants, studentId] } : r))
    }
  }

  const removeStudentFromRoom = (studentId, roomId) => {
    setStudents(students.map(s => s.id === studentId ? { ...s, roomId: null } : s))
    setRooms(rooms.map(r => r.id === roomId ? { ...r, occupants: r.occupants.filter(id => id !== studentId) } : r))
  }

  return (
    <div className="app">
      <h1>Hostel Management System</h1>

      <div className="section">
        <h2>Add Room</h2>
        <input
          type="text"
          placeholder="Room Name"
          value={newRoomName}
          onChange={(e) => setNewRoomName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Capacity"
          value={newRoomCapacity}
          onChange={(e) => setNewRoomCapacity(parseInt(e.target.value))}
          min="1"
        />
        <button onClick={addRoom}>Add Room</button>
      </div>

      <div className="section">
        <h2>Add Student</h2>
        <input
          type="text"
          placeholder="Student Name"
          value={newStudentName}
          onChange={(e) => setNewStudentName(e.target.value)}
        />
        <button onClick={addStudent}>Add Student</button>
      </div>

      <div className="section">
        <h2>Rooms</h2>
        <ul>
          {rooms.map(room => (
            <li key={room.id}>
              <strong>{room.name}</strong> (Capacity: {room.capacity}, Occupants: {room.occupants.length})
              <ul>
                {room.occupants.map(studentId => {
                  const student = students.find(s => s.id === studentId)
                  return (
                    <li key={studentId}>
                      {student.name}
                      <button onClick={() => removeStudentFromRoom(studentId, room.id)}>Remove</button>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h2>Unassigned Students</h2>
        <ul>
          {students.filter(s => s.roomId === null).map(student => (
            <li key={student.id}>
              {student.name}
              <select onChange={(e) => assignStudentToRoom(student.id, parseInt(e.target.value))}>
                <option value="">Assign to Room</option>
                {rooms.filter(r => r.occupants.length < r.capacity).map(room => (
                  <option key={room.id} value={room.id}>{room.name}</option>
                ))}
              </select>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App