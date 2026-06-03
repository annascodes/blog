import cloudinary from "@/app/lib/cloudinary";

 

export async function POST(req) {
  const body = await req.json();

  const result = await cloudinary.uploader.upload(body.image, {
    folder: "nextjs_uploads",
  });

  return Response.json(result);
}