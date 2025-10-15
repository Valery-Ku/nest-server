import { Injectable } from '@nestjs/common';

@Injectable() 
export class AppService {
  getHello(): string {
    return 'Hey, nice to see you';
  }

  getHeyMessage(): string {
    return 'How are you';
  }

  getByeMessage(): string {
    return 'See you soon';
  }
}