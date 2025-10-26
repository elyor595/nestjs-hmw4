import { ApiProperty } from "@nestjs/swagger";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "User" })
export class Users {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @ApiProperty({ default: "asad" })
  username: string;

  @Column()
  @ApiProperty({ default: "elyor@gmail.com" })
  email: string;

  @Column()
  @ApiProperty({ default: "elyorr" })
  password: string;

  @Column()
  @ApiProperty({ default: 10 })
  age: number;

  @Column()
  @ApiProperty({ default: "https://localhost:4001/img.png" })
  img: string;
}
