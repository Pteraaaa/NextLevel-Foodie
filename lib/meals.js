import sql from "better-sqlite3";
import slugify from "slugify";
import xss from "xss";

import fs from 'node:fs';
import { S3 } from "@aws-sdk/client-s3";

const s3 = new S3({
  region: 'ap-southeast-2'
})

const db = sql("meals.db");

export async function getMeals() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  //throw new Error("Rusak mas");
  return db.prepare("SELECT * FROM meals").all();
}

export function getMeal(id) {
  return db.prepare("SELECT * FROM meals WHERE slug = ?").get(id);
}

export async function createMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true });
  meal.instructions = xss(meal.instructions);

  const extensions = meal.image.name.split('.').pop();
  const fileName = `${meal.slug}.${extensions}`

  const bufferedImage = await meal.image.arrayBuffer();

  s3.putObject({
    Bucket: 'ptera-s3-nextlevel-foodies-bucket',
    Key: fileName,
    Body: Buffer.from(bufferedImage),
    ContentType: meal.image.type
  })

  meal.image = fileName;

  db.prepare(`
      INSERT INTO meals
      (title, summary, instructions, creator, creator_email, image, slug)
      VALUES
      (
        @title,
        @summary,
        @instructions,
        @creator,
        @creator_email,
        @image,
        @slug
      )
    `).run(meal);
}
