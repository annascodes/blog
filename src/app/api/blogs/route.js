import Blog from "@/lib/models/blog.model"
import { NextResponse } from "next/server"

export async function GET(req, { params }) {
    const { searchParams } = new URL(req.url)
    const lang = searchParams.get('lang')
    console.log('---lang: ', lang)

    try {
        const blogs = await Blog.find(lang === '' ? {} : { lang: lang })
        return NextResponse.json(blogs)
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: 'Err in getting blog' }, { status: 500 })
    }

}