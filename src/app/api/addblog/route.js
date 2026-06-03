
import { dbConnect } from "@/lib/dbConnection";
import { turnToSlug } from "@/lib/helperFns";
import Blog from "@/lib/models/blog.model";
import { NextResponse } from "next/server";

export async function POST(req) {

    await dbConnect()
    const body = await req.json()
    try {
        const newBlog = new Blog({
            title: body.title,
            slug: turnToSlug(body.title),
            author: body.author,
            img: body.img,
            body: body.body,
            lang: body.lang,

        })

        await newBlog.save()
        return NextResponse.json(newBlog)
    } catch (error) {
        return NextResponse.json({ error: 'Err in adding blog' }, { status: 500 })
    }



}
export async function PUT(req) {

    await dbConnect()
    const body = await req.json()
    try {
        const updBlog = await Blog.findByIdAndUpdate(body._id, {
            $set: {
                title: body.title,
                slug: turnToSlug(body.title),
                author: body.author,
                img: body.img,
                body: body.body,
                lang: body.lang,

            },

        }, { new: true })
        return NextResponse.json(updBlog)
    } catch (error) {
        console.log('err in updateing: ', error)
        return NextResponse.json({ error: 'Err in updateing blog' }, { status: 500 })
    }



}