const KEY = 'contacts'

const starterContacts = [
  { id: 1, firstName: "Emma", lastName: "Johnson", email: "emma.johnson@email.com", phone: "519-555-1001" },
  { id: 2, firstName: "Liam", lastName: "Smith", email: "liam.smith@email.com", phone: "519-555-1002" },
  { id: 3, firstName: "Olivia", lastName: "Brown", email: "olivia.brown@email.com", phone: "519-555-1003" },
  { id: 4, firstName: "Noah", lastName: "Davis", email: "noah.davis@email.com", phone: "519-555-1004" },
  { id: 5, firstName: "Ava", lastName: "Miller", email: "ava.miller@email.com", phone: "519-555-1005" },
  { id: 6, firstName: "Elijah", lastName: "Wilson", email: "elijah.wilson@email.com", phone: "519-555-1006" },
  { id: 7, firstName: "Sophia", lastName: "Moore", email: "sophia.moore@email.com", phone: "519-555-1007" },
  { id: 8, firstName: "Lucas", lastName: "Taylor", email: "lucas.taylor@email.com", phone: "519-555-1008" },
  { id: 9, firstName: "Mia", lastName: "Anderson", email: "mia.anderson@email.com", phone: "519-555-1009" },
  { id: 10, firstName: "James", lastName: "Thomas", email: "james.thomas@email.com", phone: "519-555-1010" },
  { id: 11, firstName: "Charlotte", lastName: "Jackson", email: "charlotte.jackson@email.com", phone: "519-555-1011" },
  { id: 12, firstName: "Benjamin", lastName: "White", email: "benjamin.white@email.com", phone: "519-555-1012" }
]

export function getContacts() {
  let data = JSON.parse(localStorage.getItem(KEY))


  if (!data || data.length < 12) {
    localStorage.setItem(KEY, JSON.stringify(starterContacts))
    return starterContacts
  }

  return data
}

export function saveContacts(contacts) {
  localStorage.setItem(KEY, JSON.stringify(contacts))
}