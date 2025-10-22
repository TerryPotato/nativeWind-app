import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';  
import './global.css'

//Nuestros datos
const App = () => {
  const [tareas, setTareas] = useState([
    {id: 1, texto: "Tarea de dinamica", completada: false},
    {id: 2, texto: "Subir carta de termino de servicio", completada: true},
    {id: 3, texto: "Tarea de administracion de proyectos de resposabilidad social", completada: false},
    {id: 4, texto: "Tarea de implementacion de sistemas integrados", completada: false},
    {id: 5 , texto: "Aprender react", completada: false}
  ])

  //funcion para agregar un nueva tarea
  const [nuevaTarea, setNuevaTarea] = useState('')

  //si esta vacia sale da la funcion
  const agregarTarea = () => {
    if (nuevaTarea.trim()==='') return
  }

  const tarea = {
    id: Date.now(),
    texto: nuevaTarea,
    completada : false
  }

  //copia de las que ya existian y la nueva tarea
  setTareas([...tareas, tarea])
  setNuevaTarea('')


  //eliminar una tarea
  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id))
  }

  // funcion que se va ajecutar cuando se cambia el estado de una tarea
  const toogleTarea = (id) => {
    setTareas(tareas.map(tarea =>
      tarea.id == id ? {...tarea, completada:!tarea.completada} : tarea
    ))
}
  //estados de resumen
  const tareasCompletadas = tareas.filter(item => item.completada).lenght
  const totalTareas = tareas.length

  return(
    <View className = 'flex-1 bg-yellow-50'>
      <View className = 'mb-8'>
        <Text className = 'text-4xl font-bold text-gray-800 mb-2'>
          MIS TAREAS
        </Text>
        <Text className = 'text-lg text-gray-600'>
          {tareasCompletadas} / {totalTareas} COMPLETADAS
          <View className = 'flex-row mb-6'>
            <TextInput className = 'flex-1 bg-white px-4 py-3 rounded-xl border-2 border-purple-200 text text-gray-800'
            placeholder='Escribe una nueva tarea'
            value = {nuevaTarea}
            onChange = {setNuevaTarea}
            >
            </TextInput>
          </View>
        </Text>
      </View>

    </View>
  )


}




export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
