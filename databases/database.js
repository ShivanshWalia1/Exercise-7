var data = [
    {
      "id": 1,
      "forename": "Roy",
      "surname": "Fielding"
    },
    {
      "id": 2,
      "forename": "Tim",
      "surname": "Berners-Lee"
    }
  ]

export const getAllUser = () => data

export const getUserById = (id) => data.find(item => item.id === id)

export const createUser = (item) => {
  const newId = data.length > 0 ? Math.max(...data.map(i => i.id)) + 1 : 1
  const newItem = { id: newId, ...item }
  data.push(newItem)
}

export const updateUser = (id, newItem) => {
  const index = data.findIndex(i => i.id === id)
  if (index === -1) throw new Error('Item not found')
  data[index] = { id, ...newItem }
}

export const deleteUser = (id) => {
  const index = data.findIndex(i => i.id === id)
  if (index === -1) throw new Error('Item not found')
  data.splice(index, 1)
}

export const searchUser = (term) => {
  if (!term) return data
  return data.filter(i =>
    i.forename &&
    i.forename.toLowerCase().includes(term.toLowerCase())
  )
}