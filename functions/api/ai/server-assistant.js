const VALID_PERMISSIONS = new Set([
  'Administrador',
  'Gestionar canales',
  'Gestionar roles',
  'Gestionar mensajes',
  'Expulsar miembros',
  'Fijar mensajes',
  'Enviar mensajes',
  'Leer canales',
  'Conectar a voz',
]);

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}

function extractAndParseJson(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  if (!cleaned) return null;
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function buildMultimodalParts(textPrompt, images) {
  const parts = [{ text: textPrompt }];
  if (Array.isArray(images)) {
    for (const img of images.slice(0, 4)) {
      if (!img || typeof img.data !== 'string') continue;
      const commaIdx = img.data.indexOf(',');
      const base64 = commaIdx !== -1 ? img.data.slice(commaIdx + 1) : img.data;
      if (!base64 || base64.length > 10 * 1024 * 1024) continue;
      const mimeType =
        typeof img.mimeType === 'string' && img.mimeType.startsWith('image/')
          ? img.mimeType
          : 'image/png';
      parts.push({
        inlineData: {
          mimeType,
          data: base64,
        },
      });
    }
  }
  return parts;
}

function sanitizeBuildPlan(raw) {
  const serverName =
    typeof raw?.serverName === 'string' && raw.serverName.trim()
      ? raw.serverName.trim().slice(0, 40)
      : undefined;
  const summary =
    typeof raw?.summary === 'string' && raw.summary.trim()
      ? raw.summary.trim().slice(0, 400)
      : 'Estructura diseñada e integrada por Primordial Architect AI.';
  const serverDescription =
    typeof raw?.serverDescription === 'string' && raw.serverDescription.trim()
      ? raw.serverDescription.trim().slice(0, 200)
      : 'Comunidad organizada con canales, categorías y roles automáticos.';
  const accentColor =
    typeof raw?.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.accentColor.trim())
      ? raw.accentColor.trim()
      : '#5865F2';

  const channels = (Array.isArray(raw?.channels) ? raw.channels : [])
    .slice(0, 20)
    .map((c) => {
      const type =
        c?.type === 'voice' || c?.type === 'announcement' || c?.type === 'text'
          ? c.type
          : 'text';
      const nameRaw = typeof c?.name === 'string' ? c.name.trim() : 'general';
      const name =
        type === 'voice'
          ? nameRaw.slice(0, 32)
          : nameRaw.toLowerCase().replace(/\s+/g, '-').slice(0, 32) || 'canal';
      const category =
        typeof c?.category === 'string' && c.category.trim()
          ? c.category.trim().toUpperCase().slice(0, 28)
          : 'GENERAL';
      return {
        name,
        type,
        category,
        topic: typeof c?.topic === 'string' ? c.topic.trim().slice(0, 120) : '',
        isPrivate: Boolean(c?.isPrivate),
        starterMessage:
          typeof c?.starterMessage === 'string' && c.starterMessage.trim()
            ? c.starterMessage.trim().slice(0, 400)
            : undefined,
      };
    });

  const channelUpdates = (Array.isArray(raw?.channelUpdates) ? raw.channelUpdates : [])
    .slice(0, 30)
    .map((u) => ({
      currentName: typeof u?.currentName === 'string' ? u.currentName.trim().slice(0, 40) : '',
      newName:
        typeof u?.newName === 'string' && u.newName.trim()
          ? u.newName.trim().slice(0, 40)
          : undefined,
      topic:
        typeof u?.topic === 'string' && u.topic.trim()
          ? u.topic.trim().slice(0, 140)
          : undefined,
      category:
        typeof u?.category === 'string' && u.category.trim()
          ? u.category.trim().toUpperCase().slice(0, 28)
          : undefined,
    }))
    .filter((u) => u.currentName && (u.newName || u.topic || u.category));

  const roles = (Array.isArray(raw?.roles) ? raw.roles : [])
    .slice(0, 14)
    .map((r) => ({
      name:
        typeof r?.name === 'string' && r.name.trim()
          ? r.name.trim().slice(0, 32)
          : 'Miembro',
      color:
        typeof r?.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(r.color.trim())
          ? r.color.trim()
          : '#99aab5',
      hoist: Boolean(r?.hoist),
      permissions: Array.isArray(r?.permissions)
        ? r.permissions.filter((p) => typeof p === 'string' && VALID_PERMISSIONS.has(p)).slice(0, 9)
        : ['Leer canales', 'Enviar mensajes'],
    }));

  const roleUpdates = (Array.isArray(raw?.roleUpdates) ? raw.roleUpdates : [])
    .slice(0, 20)
    .map((u) => ({
      currentName: typeof u?.currentName === 'string' ? u.currentName.trim().slice(0, 40) : '',
      newName:
        typeof u?.newName === 'string' && u.newName.trim()
          ? u.newName.trim().slice(0, 32)
          : undefined,
      color:
        typeof u?.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(u.color.trim())
          ? u.color.trim()
          : undefined,
      hoist: typeof u?.hoist === 'boolean' ? u.hoist : undefined,
      permissions: Array.isArray(u?.permissions)
        ? u.permissions.filter((p) => typeof p === 'string' && VALID_PERMISSIONS.has(p)).slice(0, 9)
        : undefined,
    }))
    .filter((u) => u.currentName);

  const categoriesOrder = Array.isArray(raw?.categoriesOrder)
    ? raw.categoriesOrder
        .filter((c) => typeof c === 'string' && c.trim())
        .map((c) => c.trim().toUpperCase().slice(0, 28))
    : Array.from(new Set(channels.map((c) => c.category)));

  return {
    serverName,
    summary,
    serverDescription,
    accentColor,
    categoriesOrder,
    channels,
    channelUpdates,
    roles,
    roleUpdates,
  };
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet(context) {
  return jsonResponse({
    ok: true,
    endpoint: '/api/ai/server-assistant',
    configured: Boolean(context?.env?.GEMINI_API_KEY),
  });
}

export async function onRequestPost(context) {
  const apiKey = context?.env?.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return jsonResponse(
      {
        error:
          'No hay una GEMINI_API_KEY configurada en las variables del servidor (Cloudflare Pages / Node).',
        missingServerKey: true,
      },
      503
    );
  }

  let body;
  try {
    body = await context.request.json();
  } catch {
    return jsonResponse({ error: 'Cuerpo JSON inválido en la petición.' }, 400);
  }

  const mode = body?.mode === 'chat' ? 'chat' : 'build';
  const cleanPrompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
  const images = Array.isArray(body?.images) ? body.images : [];
  if (!cleanPrompt && images.length === 0) {
    return jsonResponse(
      { error: 'Escribe una instrucción o adjunta una imagen para la IA.' },
      400
    );
  }

  const history = Array.isArray(body?.history) ? body.history : [];
  const serverContext = body?.serverContext || {};
  const modelName = context?.env?.GEMINI_MODEL || 'gemini-4-hydrogen';

  const systemInstruction =
    mode === 'chat'
      ? 'Eres Primordial Architect AI, una IA profesional, rápida y creativa experta en comunidades y servidores tipo Discord. En modo CHAT (gratis): responde en español natural, directo y bien estructurado. Si hay imágenes adjuntas, analízalas con precisión. Si aplica construir algo, sugiere en "suggestedBuildPrompt" una instrucción corta lista para Construir. Devuelve JSON válido con {"reply": string, "suggestedBuildPrompt"?: string}.'
      : 'Eres Primordial Architect AI, IA arquitecta senior de servidores. En modo CONSTRUIR diseña rápido en español y devuelve SOLO un JSON válido con: {"serverName"?: string, "summary": string, "serverDescription": string, "accentColor": string, "categoriesOrder": string[], "channels": [{"name": string, "type": "text"|"voice"|"announcement", "category": string, "topic": string, "isPrivate"?: boolean, "starterMessage"?: string}], "channelUpdates"?: [{"currentName": string, "newName"?: string, "topic"?: string, "category"?: string}], "roles": [{"name": string, "color": string, "hoist"?: boolean, "permissions": string[]}], "roleUpdates"?: [...]}.';

  const recentHistory = history
    .slice(-8)
    .map((h) => `${h.role === 'user' ? 'Usuario' : 'Asistente'}: ${h.content}`)
    .join('\n');
  const existingChList = (serverContext?.existingChannels || [])
    .slice(0, 30)
    .map((c) => `${c.category || 'GENERAL'} > ${c.name} (${c.type})`)
    .join('; ');
  const existingRoleList = (serverContext?.existingRoles || [])
    .slice(0, 15)
    .map((r) => r.name)
    .join(', ');

  const textPrompt =
    mode === 'chat'
      ? [
          recentHistory ? `Historial reciente:\n${recentHistory}` : '',
          `Servidor actual: "${serverContext?.name || 'Nuevo Servidor'}".`,
          existingChList ? `Canales existentes: ${existingChList}` : '',
          `Petición del usuario: ${cleanPrompt || 'Analiza las imágenes adjuntas.'}`,
        ]
          .filter(Boolean)
          .join('\n\n')
      : [
          `Servidor objetivo: "${serverContext?.name || 'Nuevo Servidor'}".`,
          serverContext?.description ? `Descripción: ${serverContext.description}` : '',
          existingChList ? `Canales ya existentes: ${existingChList}` : 'El servidor está vacío.',
          existingRoleList ? `Roles existentes: ${existingRoleList}` : '',
          `Solicitud del usuario: ${cleanPrompt || 'Construye el servidor completo.'}`,
        ]
          .filter(Boolean)
          .join('\n');

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: buildMultimodalParts(textPrompt, images) }],
          generationConfig: {
            responseMimeType: 'application/json',
            thinkingConfig: { thinkingLevel: 'LOW' },
          },
        }),
      }
    );

    const geminiJson = await geminiRes.json();
    if (!geminiRes.ok) {
      return jsonResponse(
        {
          error:
            geminiJson?.error?.message ||
            `Error del proveedor de IA (HTTP ${geminiRes.status}).`,
        },
        geminiRes.status >= 400 && geminiRes.status < 600 ? geminiRes.status : 502
      );
    }

    const rawText =
      geminiJson?.candidates?.[0]?.content?.parts
        ?.map((p) => (typeof p?.text === 'string' ? p.text : ''))
        .join('') || '';
    const parsed = extractAndParseJson(rawText);

    if (mode === 'chat') {
      const reply = parsed?.reply?.trim() || rawText.trim();
      if (!reply) {
        return jsonResponse({ error: 'La IA no devolvió contenido.' }, 422);
      }
      return jsonResponse({
        mode: 'chat',
        reply,
        suggestedBuildPrompt: parsed?.suggestedBuildPrompt?.trim() || undefined,
      });
    }

    if (!parsed) {
      return jsonResponse(
        { error: 'La IA no devolvió una estructura válida. Intenta nuevamente.' },
        422
      );
    }
    return jsonResponse({ mode: 'build', plan: sanitizeBuildPlan(parsed) });
  } catch (err) {
    return jsonResponse(
      { error: err instanceof Error ? err.message : 'Error consultando el servicio de IA.' },
      502
    );
  }
}
