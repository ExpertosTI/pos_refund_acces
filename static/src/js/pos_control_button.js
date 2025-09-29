/** @odoo-module **/

import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { patch } from "@web/core/utils/patch";
import { user } from "@web/core/user";
import { _t } from "@web/core/l10n/translation";
import { useService } from "@web/core/utils/hooks";

patch(ControlButtons.prototype, {
    setup() {
        super.setup(...arguments);
        this.orm = useService("orm");
        this.pos = usePos();
    },

    async clickRefund() {
        const hasAccess = await user.hasGroup("pos_refund_access.group_refund");
        if (hasAccess) {
            return super.clickRefund();
        }

        // Verificar si hay código configurado
        const configuredCode = this.pos?.config?.refund_authorization_code;
        if (!configuredCode) {
            this.showCustomPopup(
                _t("No se ha configurado un código de autorización para reembolsos. Contacta al administrador.")
            );
            return;
        }

        const promptMessage = _t(
            "Ingresa el código de autorización para procesar el reembolso."
        );
        const code = await this.askAuthorizationCode(promptMessage);

        if (!code) {
            return;
        }

        // Validar código localmente
        if (code === configuredCode) {
            return super.clickRefund();
        } else {
            this.showCustomPopup(_t("Código de autorización incorrecto."));
        }
    },

    askAuthorizationCode(promptMessage) {
        return new Promise((resolve) => {
            const overlay = document.createElement("div");
            const overlayId = `refund-auth-overlay-${Date.now()}`;
            const confirmId = `${overlayId}-confirm`;
            const cancelId = `${overlayId}-cancel`;
            const inputId = `${overlayId}-input`;

            overlay.setAttribute("id", overlayId);
            overlay.innerHTML = `
                <div style="
                    position: fixed; inset: 0; background: rgba(0,0,0,0.4);
                    display: flex; align-items: center; justify-content: center;
                    z-index: 10000;
                ">
                    <div style="
                        background: white; padding: 24px; border-radius: 12px;
                        box-shadow: 0px 4px 12px rgba(0,0,0,0.25); max-width: 360px;
                        width: 100%; text-align: center;
                    ">
                        <p style="font-size: 16px; margin-bottom: 16px;">
                            ${promptMessage}
                        </p>
                        <input id="${inputId}" type="password" autocomplete="one-time-code"
                            style="
                                width: 100%; padding: 10px; margin-bottom: 16px;
                                border: 1px solid #ccc; border-radius: 6px;
                            "
                        />
                        <div style="display: flex; gap: 12px; justify-content: center;">
                            <button id="${cancelId}" style="
                                padding: 8px 16px; background: #999; color: white;
                                border: none; border-radius: 6px; cursor: pointer;
                            ">${_t("Cancelar")}</button>
                            <button id="${confirmId}" style="
                                padding: 8px 16px; background: #875A7B; color: white;
                                border: none; border-radius: 6px; cursor: pointer;
                            ">${_t("Confirmar")}</button>
                        </div>
                    </div>
                </div>
            `;

            document.body.appendChild(overlay);

            const cleanup = () => {
                if (document.body.contains(overlay)) {
                    document.body.removeChild(overlay);
                }
            };

            document.getElementById(confirmId).addEventListener("click", () => {
                const value = document.getElementById(inputId).value.trim();
                cleanup();
                resolve(value);
            });

            document.getElementById(cancelId).addEventListener("click", () => {
                cleanup();
                resolve(null);
            });
        });
    },

    showCustomPopup(message) {
        const popupDiv = document.createElement("div");
        popupDiv.innerHTML = `
            <div id="customPopup" style="
                position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
                background: white; padding: 20px; border-radius: 10px;
                box-shadow: 0px 4px 6px rgba(0,0,0,0.2); text-align: center;
                z-index: 10000;
            ">
                <p style="font-size: 16px; color: red;">${message}</p>
                <button id="popupCloseBtn" style="
                    padding: 5px 15px; background: red; color: white;
                    border: none; border-radius: 5px; cursor: pointer;
                ">${_t("Cerrar")}</button>
            </div>
        `;
        document.body.appendChild(popupDiv);
        document.getElementById("popupCloseBtn").addEventListener("click", () => {
            document.getElementById("customPopup").remove();
        });
    }
});
