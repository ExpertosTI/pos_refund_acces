from odoo import api, fields, models, _


class PosConfig(models.Model):
    _inherit = "pos.config"

    refund_authorization_code = fields.Char(
        string="Código de autorización de reembolsos",
        help=(
            "Código requerido para autorizar reembolsos cuando el usuario no "
            "pertenece al grupo de gestión."
        ),
    )

    def _get_pos_ui_pos_config(self, params):
        """Añadir campo refund_authorization_code a los datos del POS"""
        config = super()._get_pos_ui_pos_config(params)
        config['refund_authorization_code'] = self.refund_authorization_code
        return config

    @api.model
    def check_refund_authorization(self, config_id, code):
        config = self.sudo().browse(config_id)
        if not config:
            return {
                "valid": False,
                "message": _("No se encontró la configuración de POS."),
            }
        if not config.refund_authorization_code:
            return {
                "valid": False,
                "message": _("No hay un código configurado. Contacta al administrador."),
            }
        if config.refund_authorization_code == code:
            return {"valid": True, "message": _("Autorización concedida.")}
        return {"valid": False, "message": _("Código incorrecto.")}
