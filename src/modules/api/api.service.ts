import { Injectable } from '@nestjs/common'

@Injectable()
export class ApiService {
  getApiInfo (): { name: string; species: string; status: string }[] {
    return [
      { name: 'Rick Sanchez', species: 'Human', status: 'Alive' },
      { name: 'Morty Smith', species: 'Human', status: 'Alive' }
    ]
  }
}

