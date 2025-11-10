import fetch from 'node-fetch';

enum BloodGroupString {
  OPositive = "O+",
  ONegative = "O-",
  APositive = "A+",
  ANegative = "A-",
  BPositive = "B+",
  BNegative = "B-",
  ABPositive = "AB+",
  ABNegative = "AB-",
}

enum GenderString {
  MALE = "male",
  FEMALE = "female",
}

 interface Root {
  users: User[]
  total: number
  skip: number
  limit: number
}

 interface User {
  id: number
  firstName: string
  lastName: string
  maidenName: string
  age: number
  gender: GenderString
  email: string
  phone: string
  username: string
  password: string
  birthDate: string
  image: string
  bloodGroup: BloodGroupString
  height: number
  weight: number
  eyeColor: string
  hair: Hair
  ip: string
  address: Address
  macAddress: string
  university: string
  bank: Bank
  company: Company
  ein: string
  ssn: string
  userAgent: string
  crypto: Crypto
  role: string
}

 interface Hair {
  color: string
  type: string
}

 interface Address {
  address: string
  city: string
  state: string
  stateCode: string
  postalCode: string
  coordinates: Coordinates
  country: string
}

 interface Coordinates {
  lat: number
  lng: number
}

 interface Bank {
  cardExpire: string
  cardNumber: string
  cardType: string
  currency: string
  iban: string
}

 interface Company {
  department: string
  name: string
  title: string
  address: Address2
}

 interface Address2 {
  address: string
  city: string
  state: string
  stateCode: string
  postalCode: string
  coordinates: Coordinates2
  country: string
}

 interface Coordinates2 {
  lat: number
  lng: number
}

 interface Crypto {
  coin: string
  wallet: string
  network: string
}


async function performOperation() {
    try {
        const response = await fetch('https://dummyjson.com/users');
        const data = await response.json() as Root;
        console.log(data);
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.error('An error occurred:', error.message);
        } else {
            console.error('An unexpected error occurred:', error);
        }
    }
}

performOperation();    