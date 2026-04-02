import axios, {
    type AxiosResponse,
    type InternalAxiosRequestConfig,
    AxiosHeaders,
} from "axios";
import {useToast} from "vue-toastification";
import {useFeedbackStore} from "@/stores/feedback";
import {h} from "vue";

export class HttpInterceptor {
    private static instance: HttpInterceptor;
    private toast = useToast();
    private feedbackStore: ReturnType<typeof useFeedbackStore> | null = null;
    private countRequest = 0;

    private skipLoaderRoutes: string[] = [];

    public static getInstance(): HttpInterceptor {
        if (!HttpInterceptor.instance) {
            HttpInterceptor.instance = new HttpInterceptor();
        }
        return HttpInterceptor.instance;
    }

    public setupInterceptors(
        feedbackStore: ReturnType<typeof useFeedbackStore>,
    ): void {
        this.feedbackStore = feedbackStore;
        this.setupAxiosInterceptors();
    }

    private setupAxiosInterceptors(): void {
        axios.interceptors.request.use(
            (config: InternalAxiosRequestConfig) => {
                const skipLoader = this.skipLoaderRoutes.some((route) =>
                    config.url?.includes(route),
                );

                (config as any).skipLoader = skipLoader;

                if (!skipLoader) {
                    if (this.countRequest === 0) {
                        this.feedbackStore?.showLoader();
                    }
                    this.countRequest++;
                }

                /* if (this.countRequest === 0) {
                  this.feedbackStore?.showLoader();
                }
                this.countRequest++; */

                const headers = new AxiosHeaders();
                headers.set("Access-Control-Allow-Origin", "*");
                headers.set("Content-Type",
                    config.data instanceof FormData
                        ? "multipart/form-data"
                        : "application/json",
                );

                const token = localStorage.getItem("token");
                if (token) {
                    headers.set("Authorization", `Bearer ${token}`);
                }


                // Agregar header X-Entity-Id si hay entidad seleccionada (Sistema multi base)
                const selectedEntity = localStorage.getItem("selectedDataSource");
                if (selectedEntity) {
                    try {
                        const entity = JSON.parse(selectedEntity);
                        if (entity.id) {
                            headers.set("X-Entity-Id", entity.id.toString());
                        }
                    } catch (error) {
                        console.error("Error parsing selectedEntity:", error);
                    }
                }

                Object.assign(config.headers, headers.toJSON());

                return config;
            },
            (error) => {
                this.decreaseRequestCount();
                return Promise.reject(error);
            },
        );

        axios.interceptors.response.use(
            (response: AxiosResponse) => {
                try {
                    this.handleResponse(response);
                } catch (e) {
                    console.error("Error en handleResponse:", e);
                } finally {
                    this.decreaseRequestCount(response.config);
                }
                return response;
            },
            (error) => {
                this.handleError(error);
                return Promise.reject(error);
            },
        );
    }

    private handleResponse(response: AxiosResponse): void {
        if (response.data.success !== undefined) {
            if (response.config.method?.toLocaleLowerCase() !== "get") {
                this.showToast(
                    response.data.message,
                    response.data.success ? "success" : "error",
                    response.data.data ? response.data.data.messageError : null,
                );
            }
        }
    }

    private handleError(error: any): void {
        this.decreaseRequestCount(error?.config);

        const message =
            error?.response?.data?.message || "Error en la solicitud";
        const extraText =
            error?.response?.data?.data?.messageError ?? null;

        this.showToast(message, "error", extraText);
    }

    private showToast(
        message: string,
        type: "success" | "error",
        extraText?: string,
    ): void {
        const finalMessage = extraText
            ? h("div", [h("span", message), h("br"), h("small", extraText)])
            : message;
        if (type === "success") {
            this.toast.success(finalMessage, {
                timeout: 2000,
            });
        } else {
            this.toast.error(finalMessage, {
                timeout: 2000,
            });
        }
    }

    private decreaseRequestCount(config?: InternalAxiosRequestConfig): void {
        const skipLoader = (config as any)?.skipLoader;
        if (!skipLoader) {
            this.countRequest = Math.max(0, this.countRequest - 1);
            if (this.countRequest === 0) {
                this.feedbackStore?.hideLoader();
            }
        }
    }
}

HttpInterceptor.getInstance();