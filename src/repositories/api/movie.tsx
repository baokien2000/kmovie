import axios from "axios";
import { Imovie, ImovieList, MovieItem } from "../interface/movie";

// export const getMovieList = async (
//     page: number,
//     callback: (data: ImovieList) => void,
//     loading? : React.Dispatch<boolean>
// ) => {
//     if (loading) loading(true)
    
//     const url = "https://ophim1.com/danh-sach/phim-moi-cap-nhat?page=" + page
//     try {
//         const response = await axios({
//             method: 'get',
//             url: url,
//         });
//         callback(response.data)
//     } catch (error) {
//         console.log(error)
//     } 
//     if (loading) loading(false)

// }
// const baseURL = "https://kmovie-api.vercel.app/movies";
const baseURL = "http://localhost:8000/movies";

export const getMovie = async (
    slug: string,
    callback: (data: Imovie) => void,
    loading?: React.Dispatch<boolean>
    ,errorCallback?: () => void
) => {
    if (loading) loading(true)
    const url = "https://vsmov.com/api/phim/" + slug

    try {
        const response = await axios({
            method: 'get',
            url: url,
        });
        callback(response.data)
    } catch (error) {
        errorCallback && errorCallback()
        console.log(error)
    } 
    if (loading) loading(false)

}
export const getMoviePerPage = async (
    page: string,
    callback: (data: { items: MovieItem[]; pagination?: { totalPages: number } } | null) => void,
    loading? : React.Dispatch<boolean>
) => {
    if (loading) loading(true)
    
    const url = "https://vsmov.com/api/danh-sach/phim-moi-cap-nhat?page=" + page

    try {
        const response = await axios({
            method: 'get',
            url: url,
        });
        callback(response.data)
    } catch (error) {
        console.log(error)
        callback(null as any)
    } 
    if (loading) loading(false)

}
export const getCategoryMovie = async (
    page: number,
    pageSize: number,
    category: string,
    callback: (data: ImovieList) => void,
    loading?: React.Dispatch<boolean>
) => {
    if (loading) loading(true);
    const payload = {
        page: page,
        pageSize: pageSize,
        category: category,
    };
    const url = `${baseURL}/Category`;

    try {
        const response = await axios({
            method: "get",
            url: url,
            params: payload,
        });
        callback(response.data);
    } catch (error) {
        console.log(error);
    }
    if (loading) loading(false);
};

export const getKMovie = async (
    page: number,
    pageSize: number,
    search: string,
    callback: (data: ImovieList) => void,
    loading?: React.Dispatch<boolean>
) => {
    if (loading) loading(true);
    const payload = {
        page: page,
        pageSize: pageSize,
        search: search,
    };
    const url = baseURL;

    try {
        const response = await axios({
            method: "get",
            url: url,
            params: payload,
        });
        callback(response.data);
    } catch (error) {
        console.log(error);
    }
    if (loading) loading(false);
};

export const Search = async (value: string, callback: (data: MovieItem[]) => void, loading?: React.Dispatch<boolean>) => {
    if (loading) loading(true);
    const payload = {
        value: value,
    };
    // const url = "https://kmovie-api.vercel.app/movies/Search"
    const url = `${baseURL}/Search`;

    try {
        const response = await axios({
            method: "get",
            url: url,
            params: payload,
        });
        callback(response.data);
    } catch (error) {
        console.log(error);
        callback([]);
    }
    if (loading) loading(false);
};

export const UpdateMoviesAPI = async (movies: any, callback: (data: MovieItem[]) => void, loading?: React.Dispatch<boolean>,errorCallback?: () => void) => {
    if (loading) loading(true);

    const url = `${baseURL}/Update`;
    try {
        const response = await axios({
            method: "post",
            url: url,
            data: movies,
        });
        console.log("im in call back sc",response.data);
        callback(response.data);
    } catch (error) {
        console.log("UpdateMoviesAPI error",error);
        errorCallback && errorCallback()
        callback([]);
    }
    if (loading) loading(false);
};


export const AddMovie = async (movies: any, callback: (data: MovieItem[]) => void, loading?: React.Dispatch<boolean>,errorCallback?: () => void) => { 
    if (loading) loading(true);

    const url = `${baseURL}/Add`;
    try {
        const response = await axios({
            method: "post",
            url: url,
            data: movies,
        });
        callback(response.data);
    } catch (error) {
        console.log("AddMovie Error",error);
        errorCallback && errorCallback()
        callback([]);
    }
    if (loading) loading(false);
}


export type SyncMoviesResult = {
    page?: number;
    totalPages?: number;
    processed: number;
    success: number;
    failed: string[];
};

export const SyncMoviesAPI = async (payload: { page?: number; slugs?: string[]; concurrency?: number }) => {
    const response = await axios({
        method: "post",
        url: `${baseURL}/Sync`,
        data: payload,
        timeout: 180000,
    });
    return response.data as SyncMoviesResult;
};

export const ClearMoviesAPI = async () => {
    const response = await axios({
        method: "post",
        url: `${baseURL}/Clear`,
    });
    return response.data as { deleted: number };
};

export const episodeHref = (slug: string | number) => {
    const value = String(slug);
    if (value.startsWith("tap-") || value === "full") return value;
    return `tap-${value}`;
};

export const episodeMatches = (itemSlug: string | number, episodeSlug: string) => {
    const value = String(itemSlug);
    const current = episodeSlug.replace(/^tap-/, "");
    return value === episodeSlug || value === current || value === `tap-${current}`;
};

export const movieImageSrc = (imagePath: string | undefined, url: string | undefined) => {
    if (!url) return "";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `${imagePath || ""}${url}`;
};

export const UpdateBlurImageAPI = async (id: string,image_url:string, callback: (data: any) => void,errorCallback?: () => void) => {
    const url = `${baseURL}/Update-blurImage`;
    try {
        const response = await axios({
            method: "post",
            url: url,
            data: {
                id: id,
                image_url: image_url
            },
        });
        callback(response.data);
    } catch (error) {
        errorCallback && errorCallback()
        console.log("UpdateBlurImageAPI Error",error);
    }
};