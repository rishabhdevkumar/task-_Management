export interface user {
  id?: any,
  name?: string,
  email?: string,
  password?: any,
  created_at?: any,
  profile?: JSON,
  is_active?: boolean
}

// ---------------- admin interfaces -------------
export interface admin{
    id?: number
    name?: string
    email?: string
    password?: string
    phone?: string
    is_active?: boolean
}
// ------------ task interfaces -----------------
export interface task{
    id?:any
    name?: string
    description?: string
    start_date?: any
    end_date?: any
    task_catagory?: any
    created_at?: Date
    is_active?: boolean
    status?: 'completed' | 'pending'; 
}
// ------------ task_catagory interfaces -----------------
export interface task_catagory{
    id?:number
    name?: string
    short_name?: string
    created_at?: Date
    is_active?: boolean
}
//   -------------- Language intrefaces -------------
export interface Language{
	id?: number
	code?: string
	name?: any
	native?: string
	is_active?: boolean
}
//   -------------- project intrefaces -------------
export interface project{
	id?: number
	title?: any
	name?: string
	image?: any
	is_active?: boolean
}

export interface message{
  id?: any
  name?: string
  email?: string
  description?: string
  created_at?: boolean
  is_active?: boolean
}